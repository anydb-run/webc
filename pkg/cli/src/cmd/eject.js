import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { siteInputs, uiRoots } from '@webc.site/site/conf.js'
import { posNorm } from '@webc.site/compile/fs.js'
import {
  BUILTIN_PUG_LI,
  BUILTIN_VIEW_LI,
  SITE_SRC_DIR
} from '@webc.site/site/resolve.js'
import { DEFAULT_SITE_DIR, ERR_CLI } from '../const.js'

const STYLE_ASSET_LI = ['svg/rss.svg', 'svg/list.svg', 'svg/page.svg'],
  EJECT_LI = [
    ...BUILTIN_PUG_LI.map((name) => 'pug/' + name),
    ...BUILTIN_VIEW_LI.map((name) => 'view/' + name),
    'style/base.styl',
    ...STYLE_ASSET_LI
  ].sort(),
  EJECT_SET = new Set(EJECT_LI),
  relDir = (from_dir, to_dir) => {
    const rel = posNorm(relative(from_dir, to_dir))
    return rel.startsWith('.') ? rel : './' + rel
  },
  // Rewrite built-in view imports so an ejected file works standalone in site/view/
  viewRewrite = (code, site_root, ui_base, batch_set) => {
    const view_dir = join(site_root, 'view'),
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
  ext_dir,
  force = false
} = {}) => {
  if (!file_li.length) throw [ERR_CLI, 'missing eject target']
  const abs_cwd = resolve(cwd),
    site_root = resolve(abs_cwd, site_dir),
    [, configured] = siteInputs(site_root),
    { webc_ui_root, ext_root, has_i18n } = uiRoots(
      abs_cwd,
      undefined,
      ext_dir ?? configured
    ),
    norm_li = file_li.map((raw) => posNorm(String(raw)).replace(/^\/+/, ''))
  for (const rel of norm_li) {
    if (!EJECT_SET.has(rel)) {
      throw [ERR_CLI, 'unknown eject target: ' + rel]
    }
  }
  const batch_set = new Set(norm_li)
  if (batch_set.has('style/base.styl')) {
    for (const asset of STYLE_ASSET_LI)
      if (!existsSync(join(site_root, asset))) batch_set.add(asset)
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
      content = viewRewrite(
        content,
        site_root,
        has_i18n ? webc_ui_root : ext_root,
        batch_set
      )
    }
    mkdirSync(dirname(dst), { recursive: true })
    write(dst, content)
    written.push(rel)
  }
  return { written, skipped }
}
