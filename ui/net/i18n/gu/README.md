# સર્વવ્યાપી નેટવર્ક અને ઇન્ટરફેસ કન્ફિગરેશન

`@i18n.site/icode/hix/net.js` પર આધારિત હલકું સર્વવ્યાપી કન્ફિગરેશન અને રિક્વેસ્ટ ટૂલ મોડ્યુલ, `globalThis.fetch` ને બદલતું નથી.

- `netConf(opt_li)` : `[કી-સ્થિરાંક, મૂલ્ય]` ટ્યુપલ યાદી પ્રમાણે સર્વવ્યાપી API પ્રીફિક્સ, ટ્રાન્સમિશન લેયર, કેપ્ચા પ્રોસેસર અને ઍરર કૉલબૅક સેટ કરે છે
- `apiUrl(path)` : સાપેક્ષ પાથને સર્વવ્યાપી `NET_API`（`CONF[NET_BASE]`）પ્રીફિક્સ સાથે જોડે છે, સંપૂર્ણ સરનામું તેજ સ્વરૂપે પાછું આપે છે
- `fReq` / `fTxt` / `fJson` / `fBin` : ડિફૉલ્ટ રીતે ક્રેડેન્શિયલ સાથે અને વર્તમાન `@webc.site/i18n` ભાષા હેડર `accept-language` સ્વયંચાલિત રીતે સંલગ્ન કરે છે, નેટવર્ક અથવા અસફળ સ્થિતિમાં સ્વયંચાલિત રીતે `NET_ON_ERR` ટ્રિગર થાય છે
- `fRaw(url, init)` : `apiUrl` સાથે જોડે છે, ક્રેડેન્શિયલ અને `accept-language` સાથે `[status, Uint8Array]` પાછું આપે છે, સ્થિતિ-કોડ સ્વયં અલગ પાડવાની જરૂર ધરાવતા બાઇનરી ઇન્ટરેક્શન કમ્પોન્ટ માટે ઉપયોગમાં લેવામાં આવે છે
- `optPick(opt_li, key)` : `[[કી, મૂલ્ય], ...]` યાદીમાંથી પછી લખાયેલ ઓવરરાઇટ ક્રમ પ્રમાણે કન્ફિગરેશન આઇટમ વાંચે છે

## કન્ફિગરેશન આઇટમના સ્થિરાંકો

- `NET_API` : મુખ્ય API પ્રીફિક્સ, `set(NET_BASE, val)` માં લખાય છે
- `NET_FETCH` : કસ્ટમ ટ્રાન્સમિશન ફંક્શન `(url, init) => Promise<Response>`, `null` પાસ કરવાથી મૂળભૂત `fetch` પુનઃસ્થાપિત થાય છે
- `NET_ON_CAPTCHA` : `set(ON_CAPTCHA, fn)` માટે નોંધાયેલ કેપ્ચા પ્રોસેસિંગ ફંક્શન
- `NET_ON_ERR` : સર્વવ્યાપી ઍરર કૉલબૅક `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// સર્વવ્યાપી ઇન્ટરફેસ પ્રીફિક્સ, કેપ્ચા પોપ-અપ અને ઍરર સૂચના કન્ફિગર કરો
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
