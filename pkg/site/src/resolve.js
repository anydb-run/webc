import { existsSync } from 'node:fs'
import { join } from 'node:path'

export const SITE_SRC_DIR = import.meta.dirname,
  BUILTIN_PUG_DIR = join(SITE_SRC_DIR, 'pug'),
  BUILTIN_VIEW_DIR = join(SITE_SRC_DIR, 'view'),
  BUILTIN_PUG_LI = [
    '_.pug',
    'asset_li.pug',
    'navL.pug',
    '_toc.pug',
    '_hero.pug',
    '404.pug',
    'doc.pug',
    'blog.pug',
    'home.pug'
  ],
  BUILTIN_VIEW_LI = [
    'article.js',
    'docMount.js',
    'doc.js',
    'blog.js',
    'home.js',
    'http404.js'
  ],
  // Ordered search dirs: local site/pug overrides built-in pkg/site/src/pug
  pugSearchDirs = (pug_dir) => [pug_dir, BUILTIN_PUG_DIR],
  // Resolve one pug template with file-level local override and built-in fallback
  pugResolve = (pug_dir, name) => {
    const local = join(pug_dir, name)
    return existsSync(local) ? local : join(BUILTIN_PUG_DIR, name)
  },
  // Build Rsbuild alias map for @webc.site/pug/<name> so CSR matches SSR overrides
  pugAliasMap = (pug_dir) => {
    const alias = {}
    for (const name of BUILTIN_PUG_LI) {
      alias['@webc.site/pug/' + name] = pugResolve(pug_dir, name)
    }
    return alias
  },
  // Resolve one view module: [is_local, abs_path_or_builtin_spec]
  viewResolve = (site_dir, name) => {
    const local = join(site_dir, 'view', name + '.js')
    if (existsSync(local)) return [true, local]
    const builtin = join(BUILTIN_VIEW_DIR, name + '.js')
    if (existsSync(builtin))
      return [false, '@webc.site/site/view/' + name + '.js']
    return [false, '']
  }
