import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Resolve UI submodule or asset path under local ui_root first, falling back to bundled webc/ui
export const uiPathResolve = (ui_root, sub) => {
    const local_p = join(ui_root, sub)
    if (existsSync(local_p)) return local_p
    const builtin = resolve(import.meta.dirname, '../../../ui', sub)
    return existsSync(builtin) ? builtin : ''
  },
  // Dynamically import a UI module from ui_root or bundled webc/ui fallback
  uiModLoad = (ui_root, sub) =>
    import(pathToFileURL(uiPathResolve(ui_root, sub)).href)
