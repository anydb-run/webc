# የጽሑፍ ይዘት ማዕቀፍ መሪ

ከ `Menu` ከ `scrollSpy` ጋር በተዋሃደ የቀኝ በኩል የሚንሳፈፍ የጽሑፍ ይዘት ክፍል፤ ከጽሑፉ ኮንቴይነር ውስጥ `id` ያላቸውን ርዕሶች በራሱ በመመርመር፣ በመንሳፈጥ ጊዜ በራሱ ማጎልበት፣ እና በSSG ስታቲክ ይዘት ላይ በቀጥታ ሃይድሬሽን ማድረግ ይችላል።

## የመጠቀም ምሳሌ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// በCSR ራሱን በመመርመር የማቅረብ ሂደት
const [setSource, setTitle, unmount] = Toc(aside, 'ዝርዝር', spyScan(article_el))

// በSSG ስታቲክ ሃይድሬሽን
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## መለኪያዎች እና የሚመለሱት

- በሜላ ዋና የሚወጣው `Toc(dom, title, src, scroll_view = window, offset = 110)` ነው፤ `src` በቋሚነት `[[id, label, level, el?], ...]` የሚል አረፋ ሲሆን፣ ከ `spyScan` ውጤት ጋር ይስማማል፤ `[setSource, setTitle, unmount]` ይመልሳል፤ ከኮንቴይነር ለመስብሰብ ሲፈልግ መጀመሪያ `spyScan(container)` መጠቀም ያስፈልጋል።
- የተሰየመው የመውጫ `tocHydrate(root, scroll_view = window, offset = 110)` ነው፤ የስታቲክ ማቅረቢያውን `.Menu.Toc` ኖድ በመቆጣጠር ከመንሳፈጥ ጋር የተያያዘ ማጎልበትን ያስገባል፣ እና የማስወገጃ ፋንክሽንን ይመልሳል።
