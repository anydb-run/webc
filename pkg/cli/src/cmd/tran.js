import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { purge, tranDir } from '@i18n.site/sdk'
import { checkNt } from '@webc.site/compile/nt.js'
import { DEFAULT_FROM, DEFAULT_RETRY } from '../const.js'

const NT_CONF = 'i18n.nt',
  normTo = (to_li = []) => [
    ...new Set(
      to_li.flatMap((to) =>
        String(to)
          .split(',')
          .map((code) => code.trim())
          .filter(Boolean)
      )
    )
  ],
  ruleMake = (base_dir, dir_li, from_lang, to) => {
    if (dir_li.length === 0) {
      return [{ dir: './**/i18n', from: from_lang, ...(to ? { to } : {}) }]
    }
    return dir_li.map((dir) => {
      const raw = String(dir),
        resolved = existsSync(join(base_dir, raw, from_lang))
          ? raw
          : raw === '.'
            ? './**/i18n'
            : join(raw, '**/i18n')
      return { dir: resolved, from: from_lang, ...(to ? { to } : {}) }
    })
  },
  writeErr = (s) => process.stderr.write(s),
  FAIL_COUNT_RE = /\b(\d+)\s+file(?:\(s\)|s?)\s+failed\b/i

// Render structured SDK progress events to stderr (TTY bar or plain line output)
export const progressRender =
  (plain = !process.stderr.isTTY, out = writeErr) =>
  (ev) => {
    const { kind, done = 0, total = 0, hit = 0, fail = 0, out: rel, msg } = ev
    if (kind === 'scan') {
      if (!plain && total > 0) {
        out('\rscan ' + done + '/' + total + ' (hit ' + hit + ')\x1b[K')
      }
      return
    }
    if (kind === 'plan') {
      if (total > 0 || hit > 0) {
        out(
          (plain ? '' : '\r\x1b[K') +
            'plan: ' +
            total +
            ' jobs, ' +
            hit +
            ' cached\n'
        )
      }
      return
    }
    if (kind === 'start') {
      if (!plain && done === 0 && rel) {
        out('\r... ' + rel + '\x1b[K')
      }
      return
    }
    if (kind === 'retry') {
      out(
        (plain ? '' : '\r\x1b[K') +
          'RETRY ' +
          (rel ? rel + ': ' : '') +
          (msg || '') +
          '\n'
      )
      return
    }
    if (kind === 'done' || kind === 'fail') {
      const pct =
          total > 0
            ? done >= total
              ? 100
              : Math.min(99, Math.floor((done * 100) / total))
            : 100,
        head = '[' + done + '/' + total + ' ' + pct + '%] ' + (rel || '')
      if (kind === 'fail') {
        out(
          (plain ? '' : '\r\x1b[K') +
            'FAIL ' +
            head +
            (msg ? ': ' + msg : '') +
            '\n'
        )
        return
      }
      if (plain) {
        out(head + '\n')
      } else {
        out(
          '\r' +
            head +
            ' (hit ' +
            hit +
            ', fail ' +
            fail +
            ')\x1b[K' +
            (done >= total ? '\n' : '')
        )
      }
      return
    }
    if (kind === 'warn' && msg) {
      out(
        (plain ? '' : '\r\x1b[K') +
          'WARN ' +
          (rel ? rel + ' ' : '') +
          msg +
          '\n'
      )
    }
  }

// Translate .nt and markdown docs via in-process @i18n.site/sdk with bounded pass retries
export default async ({
  cwd = process.cwd(),
  conf = '',
  dir_li = [],
  from_lang = DEFAULT_FROM,
  to_li = [],
  api,
  api_conf = '',
  jobs,
  theirs = false,
  clear = false,
  check = true,
  plain = false,
  quiet = false,
  retry = DEFAULT_RETRY,
  on_progress
} = {}) => {
  const base_dir = resolve(cwd),
    norm_to_li = normTo(to_li),
    to = norm_to_li.length > 0 ? norm_to_li : undefined,
    use_conf =
      Boolean(conf) ||
      (dir_li.length === 0 && existsSync(join(base_dir, NT_CONF))),
    scope = use_conf
      ? { dir: base_dir, ...(conf ? { conf } : {}) }
      : { dir: base_dir, rules: ruleMake(base_dir, dir_li, from_lang, to) }

  if (clear) {
    return { cleared: await purge(scope) }
  }
  if (check) {
    await checkNt({
      dir_li: dir_li.length > 0 ? dir_li : ['.'],
      cwd: base_dir,
      from_lang: use_conf ? '' : from_lang,
      include_demo: true
    })
  }
  const is_plain = plain || !process.stderr.isTTY,
    render = quiet ? undefined : progressRender(is_plain),
    max_retry = Number.isFinite(retry)
      ? Math.max(0, Math.trunc(retry))
      : DEFAULT_RETRY

  for (let pass = 0, prev_fail = Infinity; ; ++pass) {
    let ev_fail = 0
    const onEv = (ev) => {
      if (ev.kind === 'done' || ev.kind === 'fail') {
        ev_fail = ev.fail ?? ev_fail
      }
      if (on_progress) on_progress(ev)
      else if (render) render(ev)
    }
    try {
      return await tranDir({
        ...scope,
        ...(api ? { api } : {}),
        ...(api_conf ? { apiConf: api_conf } : {}),
        ...(jobs ? { concurrency: jobs } : {}),
        ...(to ? { to } : {}),
        ...(theirs ? { theirs: true } : {}),
        onProgress: onEv
      })
    } catch (err) {
      const match = FAIL_COUNT_RE.exec(err?.message || ''),
        fail_cnt = ev_fail || (match ? Number(match[1]) : 0)
      if (
        pass >= max_retry ||
        fail_cnt <= 0 ||
        (pass > 0 && fail_cnt >= prev_fail)
      ) {
        throw err
      }
      prev_fail = fail_cnt
      if (!quiet) {
        writeErr(
          (is_plain ? '' : '\r\x1b[K') +
            'RETRY pass ' +
            (pass + 1) +
            '/' +
            max_retry +
            ': retrying ' +
            fail_cnt +
            ' file(s)\n'
        )
      }
    }
  }
}
