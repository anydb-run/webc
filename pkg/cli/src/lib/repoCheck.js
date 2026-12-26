import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import { DEFAULT_FROM, ERR_CLI } from '../const.js'

const SKIP_RE = /(^|\/)(node_modules|dist|ext|\.[^/]+)(\/|$)|^site\/\.gen\//,
  STRIP_COMMENT_RE =
    /\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\/\/[^\n]*/g,
  POINTER_RE = /\b(pointermove|pointerrawupdate|mousemove|touchmove)\b/g,
  CREATE_EL_RE = /\bdocument\.createElement\b/g,
  IMPORT_RE = /@import\b/g,
  CSS_3D_RE = /--(?:stage-image|hero-word)\b/g,
  BOLD_RE = /\*\*[^*\n]+\*\*/g,
  FRONTMATTER_RE = /^---[\s\S]*?\n---\n*/,
  FENCE_RE = /```[\s\S]*?```/g,
  INLINE_CODE_RE = /`[^`\n]+`/g,
  maskComment = (src) =>
    src.replace(STRIP_COMMENT_RE, (m) =>
      m.startsWith('/') ? m.replace(/[^\n]/g, ' ') : m
    ),
  maskCode = (src) =>
    src
      .replace(FENCE_RE, (m) => m.replace(/[^\n]/g, ' '))
      .replace(INLINE_CODE_RE, (m) => ' '.repeat(m.length)),
  lineOf = (src, idx) => src.slice(0, idx).split('\n').length,
  scanRe = (src, re, file, rule, message, out) => {
    for (const m of src.matchAll(re))
      out.push({ file, line: lineOf(src, m.index), rule, message })
  },
  globScan = (cwd, pattern) => {
    const out = []
    for (const file of new Bun.Glob(pattern).scanSync({ cwd })) {
      const norm = file.replaceAll('\\', '/')
      if (!SKIP_RE.test(norm)) out.push(norm)
    }
    return out.sort()
  },
  fromLangRead = async (cwd) => {
    const file = join(cwd, 'i18n.nt')
    if (!existsSync(file)) return DEFAULT_FROM
    const match = (await read(file)).match(/^\s*from:\s*([^\s#]+)/m)
    return match ? match[1] : DEFAULT_FROM
  }

// Scan repository files for mechanical WebC and 3D conventions.
export const repoCheckScan = async (cwd = process.cwd()) => {
    const err_li = [],
      from_lang = await fromLangRead(cwd)

    for (const file of globScan(cwd, '{ui,site}/**/*.js')) {
      if (file === 'ui/dom/point.js' || file === 'ui/dom/_.js') continue
      const clean = maskComment(await read(join(cwd, file)))
      scanRe(
        clean,
        POINTER_RE,
        file,
        'pointer-source',
        'use pointOn from ui/dom/point.js instead of raw move events',
        err_li
      )
      if (/^ui\/[^/]+\/demo\/_\.js$/.test(file)) {
        scanRe(
          clean,
          CREATE_EL_RE,
          file,
          'demo-dom',
          'use dom helpers instead of document.createElement in demos',
          err_li
        )
      }
    }

    for (const file of globScan(cwd, '{ui,site}/**/*.styl')) {
      const clean = maskComment(await read(join(cwd, file)))
      scanRe(
        clean,
        CSS_3D_RE,
        file,
        '3d-css-var',
        'mount 3D SVG assets from JS instead of --stage-image or --hero-word',
        err_li
      )
      if (/^ui\/[^/]+\/demo\/_\.styl$/.test(file)) {
        scanRe(
          clean,
          IMPORT_RE,
          file,
          'demo-style',
          'do not @import component styles in demo/_.styl',
          err_li
        )
      }
    }

    const group_file = join(cwd, 'site/compGroup.js'),
      ui_dir = join(cwd, 'ui')
    if (existsSync(group_file) && existsSync(ui_dir)) {
      const group_src = await read(group_file)
      for (const entry of readdirSync(ui_dir, { withFileTypes: true }).sort(
        (a, b) => a.name.localeCompare(b.name)
      )) {
        const name = entry.name
        if (
          !entry.isDirectory() ||
          name.startsWith('_') ||
          (!existsSync(join(ui_dir, name, '_.js')) &&
            !existsSync(join(ui_dir, name, '_.styl')))
        )
          continue
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        if (!new RegExp('[\'"]' + escaped + '[\'"]').test(group_src)) {
          err_li.push({
            file: 'site/compGroup.js',
            line: 1,
            rule: 'ui-group',
            message: 'missing component group entry: ' + name
          })
        }
        const readme = join(ui_dir, name, 'i18n', from_lang, 'README.md')
        if (!existsSync(readme)) {
          err_li.push({
            file: 'ui/' + name + '/i18n/' + from_lang + '/README.md',
            line: 1,
            rule: 'ui-doc',
            message: 'missing ' + from_lang + ' README.md'
          })
        }
      }
    }

    for (const file of globScan(cwd, 'ui/*/i18n/' + from_lang + '/README.md')) {
      const raw = await read(join(cwd, file)),
        fm = FRONTMATTER_RE.exec(raw),
        offset = fm ? lineOf(raw, fm[0].length) - 1 : 0,
        body = fm ? raw.slice(fm[0].length) : raw,
        lead = body.length - body.trimStart().length,
        trimmed = body.slice(lead),
        h1 = trimmed.split(/\r?\n/)[0] || '',
        h1_line = offset + lineOf(body, lead)
      if (!h1.startsWith('# ') || (from_lang === 'zh' && h1.endsWith('。'))) {
        err_li.push({
          file,
          line: h1_line,
          rule: 'ui-doc',
          message:
            from_lang === 'zh'
              ? 'first line must start with "# " and not end with "。"'
              : 'first line must start with "# "'
        })
      }
      if (from_lang === 'zh') {
        const prose = maskCode(trimmed)
        for (const m of prose.matchAll(BOLD_RE)) {
          err_li.push({
            file,
            line: h1_line + lineOf(prose, m.index) - 1,
            rule: 'ui-doc',
            message: 'avoid Markdown bold (**...**) in zh README.md'
          })
        }
      }
    }

    return err_li
  },
  // CLI runner returning true when clean, false on guard violations.
  repoCheckRun = async (cwd = process.cwd()) => {
    const err_li = await repoCheckScan(cwd)
    if (!err_li.length) return true
    console.error('repo-check: rule violations detected:')
    for (const { file, line, rule, message } of err_li) {
      console.error(`  ${file}:${line} [${rule}] ${message}`)
    }
    return false
  }

if (import.meta.main) {
  const ok = await repoCheckRun(process.cwd())
  if (!ok) process.exit(ERR_CLI)
}
