import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { importScan } from '@webc.site/compile/dep_li.js'
import { fileCopy, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'

const DIR = import.meta.dirname,
  ROOT = resolve(DIR, '../..'),
  PREFIX = posNorm(relative(ROOT, DIR))

// Keep the source layout so that server and browser share the same modules.
export default async (dest, manifest, dep_ver_map) => {
  const files = new Set(walkFiles(join(DIR, 'src'))),
    pkg = structuredClone(manifest),
    { dependencies, exports } = pkg

  for (const file of files) {
    if (!isPathIn(ROOT, file))
      throw new Error('Unexpected site dependency ' + file)
    fileCopy(file, join(dest, relative(ROOT, file)))
    if (!file.endsWith('.js')) continue
    const { rel_li } = importScan(await read(file), file)
    for (const spec of rel_li) files.add(resolve(dirname(file), spec))
  }

  delete pkg.devDependencies
  // Bun resolves workspace versions only when packing from the workspace.
  for (const [name, spec] of Object.entries(dependencies))
    if (spec === 'workspace:*')
      dependencies[name] = dep_ver_map?.get(name)
        ? '^' + dep_ver_map.get(name)
        : JSON.parse(
            await read(join(DIR, 'node_modules', name, 'package.json'))
          ).version
  for (const [key, path] of Object.entries(exports))
    exports[key] = './' + PREFIX + path.slice(1)
  pkg.files = [PREFIX + '/src', 'ui']
  fileCopy(join(DIR, 'README.md'), join(dest, 'README.md'))
  await write(join(dest, 'package.json'), JSON.stringify(pkg, null, 2))
}
