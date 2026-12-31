import { existsSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import { ancestorDirs } from '@webc.site/compile/fs.js'

const PROTO_RE = /^(?:workspace:|file:|link:|catalog:|npm:|jsr:|git\+|https?:)/,
  DEP_SECTION_LI = ['dependencies', 'devDependencies', 'peerDependencies']

// Check whether import specifier targets an external @scope package other than @webc.site/*
export const isScopedExt = (spec) =>
    /^@[^/]+\//.test(spec) && !spec.startsWith('@webc.site/'),
  // Resolve external package version range from ancestor package.json manifests or node_modules
  pkgVerResolve = async (base_dir, pkg_name) => {
    for (const dir of ancestorDirs(base_dir)) {
      const path = join(dir, 'package.json')
      if (!existsSync(path)) continue
      const json = JSON.parse(await read(path))
      for (const sec of DEP_SECTION_LI) {
        const ver = json[sec]?.[pkg_name]
        if (ver && ver !== '*' && ver !== 'latest' && !PROTO_RE.test(ver))
          return ver
      }
    }

    // Declared versions in any ancestor take precedence over installed copies.
    for (const dir of ancestorDirs(base_dir)) {
      const path = join(dir, 'node_modules', pkg_name, 'package.json')
      if (!existsSync(path)) continue
      const { version } = JSON.parse(await read(path))
      if (version) return '^' + version
    }
    return ''
  }
