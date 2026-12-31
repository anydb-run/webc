import { cpSync, globSync, symlinkSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '../..'),
  LANG = new Set(['zh', 'en', 'ar']),
  include = (path) => {
    const parent = dirname(path)
    return (
      basename(path) === 'index.nt' ||
      (basename(parent) !== 'i18n' && parent !== join(ROOT, 'site/doc')) ||
      LANG.has(basename(path))
    )
  }

// Keep generated icons, caches and publish hooks inside the temporary project.
export default (root) => {
  symlinkSync(join(ROOT, 'pkg'), join(root, 'pkg'), 'dir')
  cpSync(join(ROOT, 'public/S.js'), join(root, 'public/S.js'))
  for (const name of ['package.json', 'ui', 'site', 'i18n']) {
    cpSync(join(ROOT, name), join(root, name), {
      recursive: true,
      filter: process.env.WEBC_TEST_FULL === '1' ? undefined : include
    })
  }
  // Keep the small RTL fixture complete independently of translation progress.
  // Full-site tests use the original dictionaries and documents unchanged.
  if (process.env.WEBC_TEST_FULL !== '1') {
    for (const dir of globSync(
      ['i18n', 'site/doc', 'ui/*/i18n', 'ui/*/demo/i18n'],
      { cwd: root }
    )) {
      cpSync(join(root, dir, 'zh'), join(root, dir, 'ar'), {
        recursive: true,
        force: dir.includes('/demo/')
      })
    }
  }
}
