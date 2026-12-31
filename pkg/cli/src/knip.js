import { existsSync, globSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { siteInputs, uiRoots } from '@webc.site/site/conf.js'
import { pugSearchDirs } from '@webc.site/site/resolve.js'
import { usesUi } from '@webc.site/site/nav.js'

const has3dLoader = (cwd) => {
  const pkg_file = join(cwd, 'package.json')
  if (!existsSync(pkg_file)) return false
  const pkg = JSON.parse(readFileSync(pkg_file, 'utf8')),
    spec =
      pkg.dependencies?.['@webc.site/3d'] ||
      pkg.devDependencies?.['@webc.site/3d']
  return Boolean(spec && !spec.startsWith('workspace:'))
}

// Keep the dynamic roots aligned with the view loader and component catalog.
export default (cwd) => {
  const [views, ext] = siteInputs(join(cwd, 'site')),
    { webc_ui_root } = uiRoots(cwd, undefined, ext),
    catalog = usesUi(views)
  return {
    paths: {
      '@webc.site/ui/*': [relative(cwd, webc_ui_root) + '/*'],
      '@webc.site/pug/*': pugSearchDirs(join(cwd, 'site/pug')).map(
        (dir) => relative(cwd, dir) + '/*'
      )
    },
    // These modules exist only in the bundler; @webc.site/3d loads optionally via createRequire.
    ignoreDependencies: [
      '@webc.site/meta',
      ...(catalog ? ['@webc.site/catalog'] : []),
      ...(has3dLoader(cwd) ? ['@webc.site/3d'] : [])
    ],
    entry: globSync(
      [
        ...(catalog ? ['ui/*/_.js', 'ui/*/demo/_.js'] : []),
        'dist.js',
        'site/entry/app.js',
        'site/helper.js',
        'site/publish.js',
        ...views.map((name) => 'site/view/' + name + '.js'),
        'public/S.js',
        'ui/**/bench.js',
        'tool/pre-commit.js'
      ],
      { cwd }
    ),
    project: ['*.{js,mjs}', '{site,ui,public,test,tool}/**/*.{js,mjs,cjs}']
  }
}
