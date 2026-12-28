import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Literal fallback imports also make these dependencies visible to the packer.
const loader = (sub, builtin) => (ui_root) => {
  const file = join(ui_root, sub)
  return existsSync(file) ? import(pathToFileURL(file).href) : builtin()
}

export const markdownLoad = loader(
    'markdown/_.js',
    () => import('../../../ui/markdown/_.js')
  ),
  mathLoad = loader('math/_.js', () => import('../../../ui/math/_.js')),
  langConstLoad = loader(
    '$i18n/const.js',
    () => import('../../../ui/$i18n/const.js')
  ),
  langMatchLoad = loader(
    '$i18n/match.js',
    () => import('../../../ui/$i18n/match.js')
  )
