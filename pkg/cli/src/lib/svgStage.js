import { execFileSync } from 'node:child_process'
import { lstatSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'

// Preserve externally targeted IDs, sprite paths, viewBoxes and template values.
const PLUGIN_LI = [
    'removeComments',
    'removeEditorsNSData',
    'removeUnusedNS',
    'convertColors'
  ],
  SKIP_RE = /^(?:ext|res\/(?:src|minify)|dist|node_modules)\//

export default async (cwd) => {
  const git = (args, input) =>
      execFileSync('git', args, {
        cwd,
        input,
        encoding: 'utf8',
        maxBuffer: 64 << 20
      }),
    raw = git([
      'diff',
      '--cached',
      '--raw',
      '-z',
      '--no-abbrev',
      '--no-renames',
      '--diff-filter=AM',
      '--',
      ':(icase,glob)**/*.svg'
    ])
  if (!raw) return

  const { optimize } = await import('svgo'),
    fields = raw.split('\0'),
    index_li = [],
    sync_li = []
  for (let i = 0; i < fields.length - 1; i += 2) {
    const [, mode, , oid] = fields[i].split(' '),
      path = fields[i + 1]
    if (!mode.startsWith('100') || SKIP_RE.test(path)) continue
    const src = git(['cat-file', 'blob', oid]),
      { data } = optimize(src, { path, plugins: PLUGIN_LI })
    if (Buffer.byteLength(data) >= Buffer.byteLength(src)) continue
    const hash = git(['hash-object', '-w', '--stdin'], data).trim()
    index_li.push(mode + ' ' + hash + '\t' + path + '\0')
    sync_li.push([join(cwd, path), src, data])
  }
  if (!index_li.length) return

  // Update all blobs together only after every staged SVG has parsed successfully.
  git(['update-index', '-z', '--index-info'], index_li.join(''))
  for (const [file, src, data] of sync_li) {
    if (
      lstatSync(file, { throwIfNoEntry: false })?.isFile() &&
      (await read(file)) === src
    )
      write(file, data)
  }
}
