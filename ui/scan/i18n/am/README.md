# scan የቅጅ ማሰን እና ፈረቻ

Markdown እና የሒሳብ ቀመሮች ፓርሰረሮች ላይ የጋራ የሚጠቀሙ ንጹህ JS መሳሪያዎች። በፍላጎት ይገቡ፤ ፓርሰረሮችን፣ ንድፎችን ወይም ፎንቶችን አይጫነቱም።

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

መርቀሻው በJavaScript ግሮፕ UTF-16 የኮድ አካላት ይሰላል፣ በቀጥታ ለ`slice` ማስገባት ይቻላል።

- `scanWhile(src, i, match)` ከ`i` ጀምሮ፣ `match(ቅጅ ኮድ)` የሚያጣ የመጀመሪያ ቦታ ይመልሳል፤ ስኳሩ እስከ መጨረሻው ቢደርስ፣ የግሮፕን ርዝመት ይመልሳል።
- `skipWs(src, i)` ክፍት ቦታዎችንና ታቦችን ያልፋል። `runEnd(src, i, cc)` ከተገኛው ቅጅ ጀምሮ፣ ተያዘ ተመሳሳይ ቅጆች የመጨረሻ ቦታ ይመልሳል።
- `pairEnd(src, start, left, right, skip, stop)` ከግራ መረጃው በኋላ አንድ ቦታ ጀምሮ፣ ተመሳጫ የቀኝ መረጃ ቦታ ይመልሳል። መጭመቅን እና የላብ ቅርንጫፍ ፈረቻን ይደግፋል፤ የቀኝ መረጃ ሲጠፋ `-1` ይመልሳል። ነፃው `skip(src, i, cc)` የመጨረሻውን የሚገደፍ መርቀሻ ይመልሳል፣ `stop(cc)` በውጭኛ ደረጃ ቅድመ መጨረስ ያስቻላል፣ በመጭመቅ ውስጥ ሲነጩ `-1` ይመልሳል።
- `escHtml(text)` በHTML ጽሕፈት ውስጥ ያሉ ልዩ ቅጆችን ይፈርቃል።
