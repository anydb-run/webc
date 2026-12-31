export const TITLE = 0,
  LINE = 1,
  MORE = 2,
  FOLD = 3,
  PREVIEW = 3,
  STEP = 20,
  rowAppend = (row_li, group_li, shown) => {
    for (const group of group_li) {
      const { out, hit_li } = group,
        size = Math.min(shown.get(out) ?? PREVIEW, hit_li.length)
      row_li.push({ kind: TITLE, group })
      let slug = ''
      for (let i = 0; i < size; ++i) {
        const hit = hit_li[i],
          { line } = hit,
          section = line.slug !== slug && !line.is_heading ? line.heading : ''
        row_li.push({ kind: LINE, group, hit, section })
        slug = line.slug
      }
      if (size < hit_li.length) row_li.push({ kind: MORE, group, size })
      if (size > PREVIEW) row_li.push({ kind: FOLD, group })
    }
  }
