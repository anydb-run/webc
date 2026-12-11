# የስክሮል አንክር ማጎልበትን መከታተል

ቀላል የተሟላ በJS የተጻፈ የስክሮል ተከታይ፤ በቪዩፖርት ወይም በስክሮል ውሻ ውስጥ በአሁኑ ጊዜ የተነበበውን የርዕስ ተከታታይ ቁጥር በቅጽበት ያሰላል፣ በጎን ማዕረግ ዝርዝሩን በራሱ እንዲያጎልብ ያደርጋል፤ እንዲሁም የርዕስን በራሱ የሚመርምር መሣሪያ `spyScan` ይሰጣል።

## የአጠቃቀም ምሳሌ

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## መለኪያዎችና መልስ

- በነባሪ የሚመለሰው `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` ነው፦ የ`scroll_view`ን የስክሮል ክስተት ይከታተላል፤ የሚዋጣው ንጥል ተከታታይ ቁጥር ሲቀየር `onActive(idx, el)`ን ይጠራል፣ የማጽዳት ፈንክሽን `unmount()`ን ይመልሳል
- በስም የሚመለሰው `spyScan(container, sel = 'h2[id], h3[id]')` ነው፦ በውሻው ውስጥ `id` ያላቸውን የርዕስ ንጥሎች ይመርምራል፣ `[[id, text, level, el], ...]`ን ይመልሳል
