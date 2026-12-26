import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { posNorm } from '@webc.site/compile/fs.js'
import {
  BUILTIN_PUG_LI,
  BUILTIN_VIEW_LI,
  SITE_SRC_DIR
} from '@webc.site/site/resolve.js'
import {
  DEFAULT_EXT_DIR,
  DEFAULT_SITE_DIR,
  DEFAULT_UI_DIR,
  ERR_CLI
} from '../const.js'

const EJECT_LI = [
    ...BUILTIN_PUG_LI.map((name) => 'pug/' + name),
    ...BUILTIN_VIEW_LI.map((name) => 'view/' + name),
    'style/base.styl',
    'svg/rss.svg'
  ].sort(),
  EJECT_SET = new Set(EJECT_LI),
  relDir = (from_dir, to_dir) => {
    const rel = posNorm(relative(from_dir, to_dir))
    return rel.startsWith('.') ? rel : './' + rel
  },
  // Rewrite built-in view imports so an ejected file works standalone in site/view/
  viewRewrite = (code, abs_cwd, site_root, ext_dir, batch_set) => {
    const view_dir = join(site_root, 'view'),
      ext_root = resolve(abs_cwd, ext_dir),
      ui_root = resolve(abs_cwd, DEFAULT_UI_DIR),
      ui_base =
        !existsSync(ext_root) && existsSync(join(ui_root, '$i18n/_.js'))
          ? ui_root
          : ext_root,
      ui_rel = relDir(view_dir, ui_base) + '/'
    let out = code
      .replaceAll("'@webc.site/ui/", "'" + ui_rel)
      .replaceAll("'../proto.js'", "'@webc.site/site/proto.js'")
      .replaceAll("'../url.js'", "'@webc.site/site/url.js'")
    for (const helper of ['article.js', 'docMount.js']) {
      if (
        !existsSync(join(view_dir, helper)) &&
        !batch_set.has('view/' + helper)
      ) {
        out = out.replaceAll(
          "'./" + helper + "'",
          "'@webc.site/site/view/" + helper + "'"
        )
      }
    }
    return out.replaceAll(/'@webc\.site\/pug\/([^']+)'/g, (full, name) =>
      existsSync(join(site_root, 'pug', name)) || batch_set.has('pug/' + name)
        ? "'../pug/" + name + "'"
        : full
    )
  }

export const ejectList = () => [...EJECT_LI]

// Copy selected built-in templates, views, or styles into local site/ for customization
export default async ({
  file_li = [],
  cwd = process.cwd(),
  site_dir = DEFAULT_SITE_DIR,
  ext_dir = DEFAULT_EXT_DIR,
  force = false
} = {}) => {
  if (!file_li.length) throw [ERR_CLI, 'missing eject target']
  const abs_cwd = resolve(cwd),
    site_root = resolve(abs_cwd, site_dir),
    norm_li = file_li.map((raw) => posNorm(String(raw)).replace(/^\/+/, ''))
  for (const rel of norm_li) {
    if (!EJECT_SET.has(rel)) {
      throw [ERR_CLI, 'unknown eject target: ' + rel]
    }
  }
  const batch_set = new Set(norm_li)
  if (
    batch_set.has('style/base.styl') &&
    !existsSync(join(site_root, 'svg/rss.svg'))
  ) {
    batch_set.add('svg/rss.svg')
  }

  const written = [],
    skipped = []
  for (const rel of batch_set) {
    const dst = join(site_root, rel)
    if (!force && existsSync(dst)) {
      skipped.push(rel)
      continue
    }
    let content = await read(join(SITE_SRC_DIR, rel))
    if (rel.startsWith('view/')) {
      content = viewRewrite(content, abs_cwd, site_root, ext_dir, batch_set)
    }
    mkdirSync(dirname(dst), { recursive: true })
    write(dst, content)
    written.push(rel)
  }
  return { written, skipped }
}
