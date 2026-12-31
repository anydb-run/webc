// Browser-safe helpers for deriving directory breadcrumbs and titles from SIDE_DOC tuples.

// Build Map<out, "Dir1 › Dir2"> from SIDE_DOC tuples, resilient to interleaved doc_order.
export const docPathMap = (side_doc) => {
    const dir_title = new Map(),
      pending_li = [],
      map = new Map()
    for (const [out, title, , depth = 0] of side_doc || []) {
      if (!out) {
        pending_li.push([depth, title])
        continue
      }
      if (!out.startsWith('doc/')) {
        pending_li.length = 0
        continue
      }
      const seg_li = out.slice(4).split('/')
      for (const [d, g_title] of pending_li) {
        if (d < seg_li.length - 1)
          dir_title.set(seg_li.slice(0, d + 1).join('/'), g_title)
      }
      pending_li.length = 0
      if (seg_li.length > 1) {
        const part_li = []
        for (let d = 0; d < seg_li.length - 1; ++d) {
          const dir = seg_li.slice(0, d + 1).join('/')
          part_li.push(dir_title.get(dir) || seg_li[d])
        }
        map.set(out, part_li.join(' › '))
      }
    }
    return map
  },
  // Build Map<out, title> from SIDE_DOC tuples for instant search title fallback.
  docTitleMap = (side_doc) => {
    const map = new Map()
    for (const [out, title] of side_doc || []) if (out) map.set(out, title)
    return map
  }
