import { existsSync } from 'node:fs'
import read from '@1-/read'
import write from '@3-/write'

// Load component file hash cache map { rel_path => [ver, hash] }
export const cacheLoad = async (csv_path) => {
    const map = new Map()
    if (!existsSync(csv_path)) return map
    const raw = await read(csv_path)
    for (const line of raw.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      const part_li = trimmed.split(',')
      if (part_li.length >= 3) map.set(part_li[0], [part_li[1], part_li[2]])
    }
    return map
  },
  // Persist sorted cache entries to cache.csv
  cacheDump = (csv_path, cache_map) => {
    const line_li = Array.from(cache_map, ([rel, [ver, hash]]) =>
      [rel, ver ?? '', hash ?? ''].join(',')
    ).sort((a, b) => a.localeCompare(b))
    write(csv_path, line_li.join('\n') + (line_li.length > 0 ? '\n' : ''))
  }
