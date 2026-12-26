import { join, relative } from 'node:path'
import read from '@1-/read'

const STYLE_EXT_RE = /\.(styl|css)$/i,
  SKIP_DIR_RE = /(^|\/)(node_modules|dist|ext|\.[^/]+)(\/|$)/,
  STRIP_RE =
    /\/\*[\s\S]*?\*\/|url\([^)]*\)|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\/\/[^\n]*/g,
  BAD_UNIT_RE =
    /(?<![a-zA-Z0-9_$#-])(?:-?(?:\d+(?:\.\d+)?|\.\d+))(rem|em|ex|ch|cap|ic|lh|rlh|pt|pc|cm|mm|in|q)(?![a-zA-Z0-9_-])/gi,
  runGit = (arg_li, cwd) =>
    Bun.spawnSync(['git', ...arg_li], {
      cwd,
      stdout: 'pipe',
      stderr: 'pipe'
    }),
  maskIgnorable = (src) =>
    src.replace(STRIP_RE, (match) => match.replace(/[^\n]/g, ' '))

// Scan source text for non-px units while preserving exact 1-based line and column
export const styleUnitScan = (src) => {
    const raw_li = src.split('\n'),
      clean_li = maskIgnorable(src).split('\n'),
      hit_li = []

    clean_li.forEach((line_txt, idx) => {
      for (const m of line_txt.matchAll(BAD_UNIT_RE)) {
        hit_li.push({
          line: idx + 1,
          col: m.index + 1,
          value: m[0],
          text: raw_li[idx].trim()
        })
      }
    })
    return hit_li
  },
  // List staged .styl/.css files in git index, skipping generated/external dirs
  stagedStyleLi = (root) => {
    const res = runGit(
      ['diff', '--cached', '--name-only', '--diff-filter=ACMR'],
      root
    )
    if (!res.success) return []
    return res.stdout
      .toString()
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s && STYLE_EXT_RE.test(s) && !SKIP_DIR_RE.test(s))
  },
  stagedRead = (rel, root) => {
    const res = runGit(['show', ':' + rel], root)
    return res.success ? res.stdout.toString() : ''
  },
  // List all repository .styl/.css files excluding build, external, and hidden directories
  allStyleLi = (root) => {
    const out_li = []
    for (const file of new Bun.Glob('**/*.{styl,css}').scanSync({
      cwd: root
    })) {
      if (!SKIP_DIR_RE.test(file)) out_li.push(file)
    }
    return out_li.sort()
  },
  // Check given stylesheet files and return [{ file, hit_li }] for violations
  styleUnitCheck = async (file_li, root, staged = false) => {
    const err_li = []
    for (const file of file_li) {
      const src = staged
          ? stagedRead(file, root)
          : await read(join(root, file)),
        hit_li = styleUnitScan(src)
      if (hit_li.length) err_li.push({ file, hit_li })
    }
    return err_li
  },
  // CLI runner returning true when clean, false on violations
  styleUnitRun = async (cwd = process.cwd(), staged = false, arg_li = []) => {
    const explicit_li = arg_li
        .filter((a) => a !== '--staged' && a !== '--all')
        .map((p) => (p.startsWith('/') ? relative(cwd, p) : p))
        .filter((p) => STYLE_EXT_RE.test(p) && !SKIP_DIR_RE.test(p)),
      file_li = staged
        ? stagedStyleLi(cwd)
        : explicit_li.length
          ? explicit_li
          : allStyleLi(cwd)
    if (!file_li.length) return true
    const err_li = await styleUnitCheck(file_li, cwd, staged)
    if (!err_li.length) return true
    console.error(
      'style-unit-check: non-px units detected. Please use px instead:'
    )
    for (const { file, hit_li } of err_li) {
      for (const { line, col, value, text } of hit_li) {
        console.error(
          '  ' + file + ':' + line + ':' + col + '  ' + value + '  | ' + text
        )
      }
    }
    return false
  }

if (import.meta.main) {
  const arg_li = process.argv.slice(2),
    staged = arg_li.includes('--staged'),
    ok = await styleUnitRun(process.cwd(), staged, arg_li)
  if (!ok) process.exit(1)
}
