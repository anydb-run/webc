# የድረ-ገጹ ውስጣዊ አገናኞችን ያለ ገጹን ማደስ መያዝ እና ውጫዊ አገናኞችን በአዲስ መስኮት መክፈት

ለድር አሳሽ በኩል የተዘጋጀ የንጹሕ JS የአገናኝ ምደባ እና የጠቅታ መያዣ መሣሪያ ነው፤ ተመሳሳይ ምንጭ ያላቸው HTML አገናኞች ገጹ ሳይደስ በራውተር ወይም PJAX ይተካሉ፣ ውጫዊ አገናኞች ደግሞ በራስ-ሰር በአዲስ መስኮት እንዲከፈቱ ይዋቀራሉ（ለ Web በኩል ብቻ）。

## የአጠቃቀም ምሳሌ

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## የሚወሰዱ በይነገጾች

- `selfLink(a, e, skip_li)`፦ ተመሳሳይ ምንጭ ያላቸው HTML አገናኞች ነባሪ ሽግግሩን ይከልክላል እና `[url, same_doc, hash]`ን ይመልሳል（ውጫዊ አገናኞች ላይ `target="_blank"` እና `rel="noopener noreferrer"` በራስ-ሰር ይጨመራል፣ ከዚያም `null` ይመልሳል）
- `linkBind(root, onNav, skip_li)`፦ በመያዣው ላይ የ`click` ክስተትን ይወክላል፤ የመመለሻ ጥሪ ፊርማው `(url, same_doc, hash, link)` ሲሆን የማስወገጃ ተግባርን ይመልሳል
- `DEFAULT_SKIP_LI`፦ በነባሪ የሚዘለሉ የስታቲክ ሀብቶች ቅድመ ቅጥያዎች ዝርዝር（`/static/`፣ `/ls/`፣ `/font/` ወዘተ）
