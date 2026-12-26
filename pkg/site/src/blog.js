import { BP_DATE, BP_OUT, BP_TAG } from './proto.js'

// Count tags across posts, ordered by count desc then first appearance: [[slug, name, count], ...]
const blogTagBuild = (post_li, dict) => {
    const count_map = new Map()
    for (const post of post_li) {
      for (const tag of post[BP_TAG]) {
        count_map.set(tag, (count_map.get(tag) || 0) + 1)
      }
    }
    return [...count_map]
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => [tag, dict['tag_' + tag] || tag, count])
  },
  // Group posts by year: [[year, [[out, title, date, month_day, tag_li], ...]], ...]
  blogGroupBuild = (post_li) => {
    const sorted_li = post_li.toSorted(
        (a, b) =>
          b[BP_DATE].localeCompare(a[BP_DATE]) ||
          b[BP_OUT].localeCompare(a[BP_OUT])
      ),
      year_map = new Map()
    for (const item of sorted_li) {
      const yr = item[BP_DATE].slice(0, 4)
      let bucket = year_map.get(yr)
      if (!bucket) {
        bucket = []
        year_map.set(yr, bucket)
      }
      bucket.push(item)
    }
    return [...year_map.entries()]
  }

export const blogDateOf = (meta, hist) =>
    String(meta.date || hist?.created || hist?.updated || '').slice(0, 10),
  blogSide = async (page_li, mdParsed, history_map, dict, rss_li) => {
    const post_li = await Promise.all(
        page_li.map(async (p) => {
          const info = await mdParsed(p),
            date = blogDateOf(info.meta, history_map.get(p.out))
          return [
            p.out,
            info.title || p.out,
            date,
            date.slice(5, 10),
            info.meta.tag_li,
            ...(p.draft ? [1] : [])
          ]
        })
      ),
      tag_li = blogTagBuild(post_li, dict),
      group_li = blogGroupBuild(post_li),
      rss_href =
        rss_li.find((r) => r[1].includes('/blog/'))?.[1] || rss_li[0]?.[1] || ''
    return [tag_li, group_li, rss_href]
  }
