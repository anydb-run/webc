# የጽሑፍ ይዘት ማዕቀፍ መሪ

ከ `Menu` ከ `scrollSpy` ጋር በተዋሃደ የቀኝ በኩል የሚንሳፈፍ የጽሑፍ ይዘት ክፍል፤ ከጽሑፉ ኮንቴይነር ውስጥ `id` ያላቸውን ርዕሶች በራሱ በመመርመር፣ በመንሳፈጥ ጊዜ በራሱ ማጎልበት፣ እና በSSG ስታቲክ ይዘት ላይ በቀጥታ ሃይድሬሽን ማድረግ ይችላል።

## ግንኙነት ዋና ነጥቦች

በመጀመሪያ ዋናውን ይዘት አጣኝ፣ ከዚያ `spyScan(article)` ውጤትን ወደ ዝርዝር ያላኩ። ናሙና ተባብሮ ሲቀያየር `init(title, src)` ይጠሙ፤ አካላቱ ጥቕሉን ባለባለውን የማንቀሳቀስ ተከታተይ በማቀዛቀዝ ይተካል። የራስ-ግብረ-ሞኛ የማንቀሳቀስ አካላት ሲተገብር፣ ተመሳሳይ አካላትን ወደ ዝርዝር ያላኩ። ሲከነፍስ `unmount()` ይጠሙ።

## የመጠቀም ምሳሌ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// በCSR ራሱን በመመርመር የማቅረብ ሂደት
const [init, unmount] = Toc(aside)
init('መደብ', spyScan(article_el))

// በSSG ስታቲክ ሃይድሬሽን
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## መለኪያዎች እና የሚመለሱት

- `Toc(dom, scroll_view = window, offset = 110)` ይመልሰ `[init, unmount]`።
- `init(title, src)` ርዕስትን እና መደብን በተመጣጣም ያዘምናል። `src` `[[id, label, level, el?], ...]` ወሰብ ነው፣ ከ `spyScan` ውጤት ጋር ተመጣጣኝ ነው።
- የተሰየመው የመውጫ `tocHydrate(root, scroll_view = window, offset = 110)` ነው፤ የስታቲክ ማቅረቢያውን `.Menu.Toc` ኖድ በመቆጣጠር ከመንሳፈጥ ጋር የተያያዘ ማጎልበትን ያስገባል፣ እና የማስወገጃ ፋንክሽንን ይመልሳል።
