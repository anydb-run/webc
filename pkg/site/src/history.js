import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { relative } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'

const HEADER = 'path,created,updated,hash',
  sha12 = (txt) =>
    createHash('sha256')
      .update(String(txt || ''), 'utf8')
      .digest('hex')
      .slice(0, 12),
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

// Parse path,created,updated,hash CSV file into Map<path, { created, updated, hash }>
export const historyRead = async (csv_path) => {
    const map = new Map()
    if (!existsSync(csv_path)) return map
    const raw = await read(csv_path)
    for (const line of raw.split('\n')) {
      const t = line.trim()
      if (!t || t === HEADER) continue
      const [path, created, updated, hash] = t.split(',')
      if (path)
        map.set(path, {
          created: created || '',
          updated: updated || '',
          hash: hash || ''
        })
    }
    return map
  },
  // Sync committed history.csv with source-language document entries and return updated map
  historySync = async (
    csv_path,
    item_li,
    cwd,
    now_iso = new Date().toISOString()
  ) => {
    const prev_map = await historyRead(csv_path),
      next_map = new Map(prev_map)

    for (const item of item_li) {
      const hash = sha12(item.content),
        existing = prev_map.get(item.path)
      if (!existing) {
        const created = isoNorm(
          item.front_date || gitCreatedOf(item.abs_file, cwd),
          now_iso
        )
        next_map.set(item.path, { created, updated: created, hash })
      } else if (existing.hash !== hash) {
        next_map.set(item.path, {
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
    const next_csv = lines.join('\n') + '\n',
      prev_csv = existsSync(csv_path) ? await read(csv_path) : ''
    if (next_csv !== prev_csv) write(csv_path, next_csv)

    return next_map
  }
