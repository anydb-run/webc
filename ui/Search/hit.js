import { lineMatch, MISS } from '../Highlight/query.js'

const TITLE = 0,
  SECTION = 1,
  BODY = 2,
  PATH = 3,
  KIND_COUNT = 4,
  rank = (tier, kind) => tier * KIND_COUNT + kind

export const rankCompare = (a, b) => a.rank - b.rank

export default ({ out, title, path, line_li }, pattern) => {
  const [title_tier] = lineMatch(title.toLowerCase(), pattern),
    [path_tier] = lineMatch(out.toLowerCase(), pattern),
    hit_li = []
  let best = Math.min(rank(title_tier, TITLE), rank(path_tier, PATH))
  for (const line of line_li) {
    const [tier, pos, length] = lineMatch(line.lower, pattern)
    if (tier === MISS) continue
    const order = rank(tier, line.is_heading ? SECTION : BODY)
    best = Math.min(best, order)
    hit_li.push({ line, pos, length, rank: order })
  }
  if (!hit_li.length && title_tier === MISS && path_tier === MISS) return
  hit_li.sort(rankCompare)
  return {
    out,
    title,
    path,
    rank: best,
    hit_li,
    title_hit: title_tier !== MISS,
    path_hit: path_tier !== MISS
  }
}
