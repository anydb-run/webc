import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { purge, tranDir } from '@i18n.site/sdk'
import { checkNt } from '@webc.site/compile/nt.js'
import { DEFAULT_FROM } from '../const.js'

const NT_CONF = 'i18n.nt',
  normTo = (to_li = []) => {
    const out_li = []
    for (let i = 0; i < to_li.length; ++i) {
      const part_li = String(to_li[i]).split(',')
      for (let j = 0; j < part_li.length; ++j) {
        const code = part_li[j].trim()
        if (code && !out_li.includes(code)) out_li.push(code)
      }
    }
    return out_li
  },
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
  }

// Translate .nt and markdown docs via in-process @i18n.site/sdk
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
  check = true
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
  return tranDir({
    ...scope,
    ...(api ? { api } : {}),
    ...(api_conf ? { apiConf: api_conf } : {}),
    ...(jobs ? { concurrency: jobs } : {}),
    ...(to ? { to } : {}),
    ...(theirs ? { theirs: true } : {})
  })
}
