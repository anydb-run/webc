import { resolve } from 'node:path'
import { meshCheck } from '../mesh.js'

export default async (dir_li) => {
  const rows = []
  for (const dir of dir_li) {
    const { default: spec } = await import(resolve(dir, 'bench.js'))
    if (!spec.mesh) throw Error('Missing mesh() in ' + dir + '/bench.js')
    rows.push({ dir, ...meshCheck(spec) })
  }
  return rows
}
