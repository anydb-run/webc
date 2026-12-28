import { globSync } from 'node:fs'
import { join, relative } from 'node:path'
import { siteInputs, uiRoots } from '@webc.site/site/conf.js'
import { pugSearchDirs } from '@webc.site/site/resolve.js'
import { usesUi } from '@webc.site/site/nav.js'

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
    // These modules exist only in the bundler.
    ignoreDependencies: [
      '@webc.site/meta',
      ...(catalog ? ['@webc.site/catalog'] : [])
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
