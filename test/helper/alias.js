import { join, resolve } from 'node:path'

const UI_DIR = resolve(import.meta.dirname, '../../ui'),
  PFX = '@webc.site/ui/'

// Mirror Rsbuild's @webc.site/ui alias for direct Bun unit test imports
Bun.plugin({
  name: 'webc-ui-alias',
  setup: (build) => {
    build.onResolve({ filter: /^@webc\.site\/ui\// }, ({ path }) => ({
      path: join(UI_DIR, path.slice(PFX.length))
    }))
  }
})
