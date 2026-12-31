# የድረ-ገጹ ውስጣዊ አገናኞችን ያለ ገጹን ማደስ መያዝ እና ውጫዊ አገናኞችን በአዲስ መስኮት መክፈት

ለዳራ ገጽ የተዘጋጀ ንጹሕ JS የማያያዝ ምደባ እና የመጫን መከላከያ መሣሪያ፤ በተመሳሳይ ምንጭ ያሉ የHTML ማያያዞች በራውተር ይቆጣጠራሉ፣ ከውጭ ያሉ ማያያዞች በራሳቸው በአዲስ መስኮት ይከፈታሉ (ለዌብ ገጽ ብቻ)።

## የማስገባት ዋና ነጥቦች

በኮንቴይነሩ ውስጥ ብዙ ተለዋዋጭ ማያያዞች ሲኖሩ `linkBind(root, onNav)` አንድ ጊዜ ብቻ ይታሰራል። `onNav` የመዳረሻ አድራሻውን፣ በተመሳሳይ ገጽ ላይ መሆኑን፣ አንኮራኩሩን እና የመነሻ ማያያዙን ይቀበላል። በ[ራውተር](https://webc.site/zh/ui/router) የተቆጣጠሩ ገጾች እንደገና መታሰር አያስፈልጋቸውም። ኮንቴይነሩን ሲያስወግዱ የሚመለሰውን የማስወገጃ ፋንክሽን ያስፈጽሙ።

## የአጠቃቀም ምሳሌ

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## የሚወሰዱ በይነገጾች

- `selfLink(a, e, skip_li?, local?)`፦ በተመሳሳይ ምንጭ ያሉ የHTML ማያያዞች ከመደበኛው ማሸጋገር ይከላከላሉ እና `[url, same_doc, hash]`ን ይመልሳሉ (ከውጭ ያሉ ማያያዞች `target="_blank"` እና `rel="noopener noreferrer"` በራሳቸው ይሞላሉ እና `null` ይመልሳሉ)።
- `linkBind(root, onNav, skip_li?, local?)`፦ በኮንቴይነሩ ላይ የ`click` ኢቨንትን ይተዳደራል፤ የካልባክ ፍርም ምልክት `(url, same_doc, hash, link)` ሲሆን የማስወገጃ ፋንክሽንን ይመልሳል።
- `DEFAULT_SKIP_LI`፦ በነባሪ የሚዘለሉ የስታቲክ ሀብቶች ቅድመ ቅጥያዎች ዝርዝር（`/static/`፣ `/ls/`፣ `/font/` ወዘተ）
- `local` በነባሪ `false` ነው። የአካል ፋይል ማስቀደም ሲሆን `true` ማስገባት በተመሳሳይ ፕሮቶኮል ላይ ያሉ የመነሻ መንገድ እና የአንኮራኩር ማያያዞችን መከላከል ይችላል።
