import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { relative } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { sha } from '@webc.site/compile/fs.js'

const HEADER = 'path,created,updated,hash',
  gitCreatedOf = (abs_file, cwd) => {
    if (!abs_file || !existsSync(abs_file)) return ''
    const rel = relative(cwd, abs_file),
      res = spawnSync(
        'git',
        ['log', '--diff-filter=A', '--follow', '--format=%aI', '-1', '--', rel],
        { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      )
    return res.status === 0 ? res.stdout.trim().split('\n')[0] || '' : ''
  },
  isoNorm = (raw, fallback) => {
    if (!raw) return fallback
    const d = new Date(raw)
    return Number.isNaN(d.getTime()) ? fallback : d.toISOString()
  }

// Compute timestamps once. Only persist them after the build succeeds.
export const historyLoad = async (
  csv_path,
  page_li,
  cwd,
  now_iso = new Date().toISOString()
) => {
  const next_map = new Map(),
    raw = existsSync(csv_path) ? await read(csv_path) : ''
  for (const line of raw.split('\n')) {
    const t = line.trim()
    if (!t || t === HEADER) continue
    const [path, created, updated, hash] = t.split(',')
    if (path)
      next_map.set(path, {
        created: created || '',
        updated: updated || '',
        hash: hash || ''
      })
  }
  if (!page_li) return [next_map]
  for (const { out, source } of page_li) {
    if (!source) continue
    const hash = sha(source.content, 12, 'hex'),
      existing = next_map.get(out)
    if (!existing) {
      const created = isoNorm(
        source.meta.date || gitCreatedOf(source.abs_file, cwd),
        now_iso
      )
      next_map.set(out, { created, updated: created, hash })
    } else if (existing.hash !== hash) {
      next_map.set(out, {
        created: existing.created,
        updated: now_iso,
        hash
      })
    }
  }

  const lines = [HEADER]
  for (const key of [...next_map.keys()].sort()) {
    const row = next_map.get(key)
    lines.push([key, row.created, row.updated, row.hash].join(','))
  }
  const next_csv = lines.join('\n') + '\n'
  return [
    next_map,
    () => {
      if (next_csv !== raw) write(csv_path, next_csv)
    }
  ]
}
