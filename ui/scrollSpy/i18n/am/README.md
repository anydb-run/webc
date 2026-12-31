# የስክሮል አንክር ማጎልበትን መከታተል

ቀላል የተሟላ በJS የተጻፈ የስክሮል ተከታይ፤ በቪዩፖርት ወይም በስክሮል ውሻ ውስጥ በአሁኑ ጊዜ የተነበበውን የርዕስ ተከታታይ ቁጥር በቅጽበት ያሰላል፣ በጎን ማዕረግ ዝርዝሩን በራሱ እንዲያጎልብ ያደርጋል፤ እንዲሁም የርዕስን በራሱ የሚመርምር መሣሪያ `spyScan` ይሰጣል።

## የመግቢያ ዋና ነጥቦች

በማንበብ ቅደም ተከተል የተደረደሩ የርዕስ ኖዶችን እና `onActive(index, el)`ን ያስገቡ። በመያያዝ ጊዜ የአሁኑን አባል ወዲያውኑ ይመሳሰሉ፤ በኋላ ግን የተገኘው አባል ሲቀየር ብቻ መልሱ ይጠራል። ዋናው ይዘት ከተሃደረ በኋላ የቀድሞውን መከታተኛ ያስወግዱ፣ ከዚያም በአዲሱ የርዕስ ዝርዝር እንደገና ያያዙ።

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

- በነባሪ `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` ይለቀቃል፦ `target_li` ለመሆን የተወሰነ የኤለመንት አረፋ ነው፣ የ `scroll_view` የመንሸራተት ክስተትን ይከታተላል፣ የሚዋደደው ኤለመንት ኢንዴክስ ሲቀየር `onActive(idx, el)`ን ይመልሳል፣ እንዲሁም የማጽዳት ፋንክሽን `unmount()`ን ይመልሳል።
- በስም የሚመለሰው `spyScan(container, sel = 'h2[id], h3[id]')` ነው፦ በውሻው ውስጥ `id` ያላቸውን የርዕስ ንጥሎች ይመርምራል፣ `[[id, text, level, el], ...]`ን ይመልሳል
