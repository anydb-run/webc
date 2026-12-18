# සමස්ත ජාල සහ අතුරුමුහුණත් සැකසුම්

`@i18n.site/icode/hix/net.js` මත පදනම් වූ සැහැල්ලු සමස්ත සැකසුම් සහ ඉල්ලීම් මෙවලම් මොඩියුලයක්, `globalThis.fetch` වෙනස් නොකරයි.

- `netConf(opt_li)`：`[තාත්‍රික නම, අගය]` යුගල ලැයිස්තුව අනුව සමස්ත API පෙරපෙළ, ප්‍රවාහන ස්තරය, සත්‍යාපන කේත ප්‍රක්‍රියාකරු සහ දෝෂ කැලබක් සැකසයි
- `apiUrl(path)`：සාපේක්ෂ පථය සමස්ත `NET_API`（`CONF[NET_BASE]`）පෙරපෙළට එක් කරයි; නිරපේක්ෂ ලිපිනයක් නම් එය වෙනස් නොකර ආපසු ලබා දෙයි
- `fReq` / `fTxt` / `fJson` / `fBin`：සාමාන්‍යයෙන් සහතික තොරතුරු රැගෙන යන අතර වර්තමාන `@webc.site/i18n` භාෂා හෙඩරය වන `accept-language` ද ස්වයංක්‍රීයව ඇතුළත් කරයි; ජාල දෝෂ හෝ සාර්ථක නොවන තත්ත්වයකදී `NET_ON_ERR` ස්වයංක්‍රීයව ක්‍රියාත්මක කරයි
- `fRaw(url, init)`：`apiUrl` එක් කර, සහතික තොරතුරු සහ `accept-language` රැගෙන ගොස් `[status, Uint8Array]` ආපසු ලබා දෙයි; තත්ත්ව කේත තමන්ම වෙන්කරගත යුතු ද්විමය අන්තර්ක්‍රියා සංරචක සඳහා භාවිත කෙරේ
- `optPick(opt_li, key)`：`[[තාත්‍රික නම, අගය], ...]` ලැයිස්තුවෙන් පසුව ලියූ අගයන්ගේ පෙළඹවීම අනුව සැකසුම් අයිතම කියවයි

## සැකසුම් අයිතම තාත්‍රික නම්

- `NET_API`：ප්‍රධාන API පෙරපෙළ; `set(NET_BASE, val)` මඟින් ලියයි
- `NET_FETCH`：කස්ටම් ප්‍රවාහන ශ්‍රිතය `(url, init) => Promise<Response>`; `null` යැවීමෙන් මුල් `fetch` ශ්‍රිතයට ආපසු යයි
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` මඟින් ලියාපදිංචි කරන සත්‍යාපන කේත ප්‍රක්‍රියාකරණ ශ්‍රිතය
- `NET_ON_ERR`：සමස්ත දෝෂ කැලබක් `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// සමස්ත අතුරුමුහුණත් පෙරපෙළ, සත්‍යාපන කේත පොප්-අප් සහ දෝෂ දැනුම්දීම් සැකසීම
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
