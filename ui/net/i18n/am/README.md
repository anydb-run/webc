# የአጠቃላይ አውታረ መረብ እና መገናኛ ኮንፊገሬሽን

ለ `@i18n.site/icode/hix/net.js` በተመሠረተ ቀላል የአጠቃላይ ኮንፊገሬሽን እና የጥያቄ መሣሪያ ሞዱል ሲሆን `globalThis.fetch`ን አይለውጥም።

- `netConf(opt_li)`፦ በ `[ቁልፍ ቋሚ፣ እሴት]` ትሬል ዝርዝር መሠረት የአጠቃላይ API ፕሬፊክስን፣ የማስተላለፊያ ንብርብሩን፣ የማረጋገጫ ኮድ አስፈጻሚውን እና የስህተት ካልባክን ያቀናብራል።
- `apiUrl(path)`፦ አንጻራዊ መንገዱን ከአጠቃላይ `NET_API` (`CONF[NET_BASE]`) ፕሬፊክስ ጋር ያገናኛል፤ ፍጹም አድራሻዎችን ግን ሳይለውጥ ይመልሳል።
- `fReq` / `fTxt` / `fJson` / `fBin`፦ በነባሪ መረጃ ማረጋገጫን ይዘው የአሁኑን `@webc.site/i18n` ቋንቋ ራስ `accept-language` በራሱ ይጨምራሉ፤ የአውታረ መረብ ወይም ያልተሳካ ሁኔታ ሲኖር `NET_ON_ERR`ን በራሱ ያነሳሳሉ።
- `fRaw(url, init)`፦ `apiUrl`ን ያገናኛል፣ መረጃ ማረጋገጫን እና `accept-language`ን ይዞ `[status, Uint8Array]`ን ይመልሳል፤ ይህም የስህተት ኮዱን በራሳቸው ለመለየት የሚፈልጉ የባይናሪ መስተጋብር ክፍሎች ለመጠቀም ነው።
- `optPick(opt_li, key)`፦ ከ `[[ቁልፍ፣ እሴት]፣ ...]` ዝርዝር ውስጥ የቆየውን የኋለ ጽሑፍ ማካካሻ ቅደም ተከተል በመከተል የኮንፊገሬሽን አባሉን ያነባል።

## የኮንፊገሬሽን አባላት ቋሚዎች

- `NET_API`፦ ዋናው የAPI ፕሬፊክስ ሲሆን `set(NET_BASE, val)` ውስጥ ይጻፋል።
- `NET_FETCH`፦ የተለየ የማስተላለፊያ ተግባር `(url, init) => Promise<Response>` ሲሆን `null` ሲላክ የነባሪውን `fetch` ይመልሳል።
- `NET_ON_CAPTCHA`፦ `set(ON_CAPTCHA, fn)` ለመመዝገብ የሚውል የማረጋገጫ ኮድ አስፈጻሚ ተግባር።
- `NET_ON_ERR`፦ የአጠቃላይ የስህተት ካልባክ `(url_label, err_or_status) => void`።

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// የአጠቃላይ መገናኛ ፕሬፊክስን፣ የማረጋገጫ ኮድ መስኮትን እና የስህተት ማሳወቂያን አቀናብር
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
