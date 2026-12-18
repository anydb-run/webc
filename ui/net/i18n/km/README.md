# ការកំណត់បណ្ដាញ និងចំណុចប្រទាក់សកល

ម៉ូឌុលឧបករណ៍សម្រាប់ការកំណត់សកល និងការស្នើសុំដ៏ស្រាល ដែលផ្អែកលើ `@i18n.site/icode/hix/net.js` ដោយមិនកែប្រែ `globalThis.fetch`។

- `netConf(opt_li)`៖ កំណត់ផ្នែកមុខ API សកល ស្រទាប់បញ្ជូន កម្មវិធីដោះស្រាយកូដបញ្ជាក់ និងអនុគមន៍ប្រតិកម្មកំហុស តាមបញ្ជីទុក្ខផ្សំ `[គន្លឹះថេរ, តម្លៃ]`
- `apiUrl(path)`៖ បន្ថែមផ្លូវសមាមាត្រទៅនឹងផ្នែកមុខ `NET_API` សកល (`CONF[NET_BASE]`) ហើយបង្ហាញអាសយដ្ឋានពេញលេញដដែល
- `fReq` / `fTxt` / `fJson` / `fBin`៖ ជាធម្មតាផ្ទុកព័ត៌មានសម្គាល់ខ្លួន និងបន្ថែមក្បាល `accept-language` របស់ `@webc.site/i18n` បច្ចុប្បន្នដោយស្វ័យប្រវត្តិ ហើយនឹងបង្ក `NET_ON_ERR` ដោយស្វ័យប្រវត្តិ នៅពេលបណ្ដាញឬស្ថានភាពមិនជោគជ័យ
- `fRaw(url, init)`៖ បន្ថែម `apiUrl` ផ្ទុកព័ត៌មានសម្គាល់ខ្លួន និង `accept-language` រួចបង្ហាញ `[status, Uint8Array]` សម្រាប់សមាសភាគអន្តរកម្មទិន្នន័យប៊ីនារីដែលត្រូវការបែងចែកលេខស្ថានភាពដោយខ្លួនឯង
- `optPick(opt_li, key)`៖ អានតម្លៃកំណត់ពីបញ្ជី `[[គន្លឹះ, តម្លៃ], ...]` តាមលំដាប់ការសរសេរជំនួសក្រោយ

## ថេរនៃតម្លៃកំណត់

- `NET_API`៖ ផ្នែកមុខ API ចម្បង សរសេរតាម `set(NET_BASE, val)`
- `NET_FETCH`៖ អនុគមន៍បញ្ជូនដែលកំណត់ដោយខ្លួនឯង `(url, init) => Promise<Response>` បញ្ជូន `null` ដើម្បីស្ដារ `fetch` ដើមឡើងវិញ
- `NET_ON_CAPTCHA`៖ អនុគមន៍ដោះស្រាយកូដបញ្ជាក់ដែលចុះឈ្មោះសម្រាប់ `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`៖ អនុគមន៍ប្រតិកម្មកំហុសសកល `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// កំណត់ផ្នែកមុខចំណុចប្រទាក់សកល បង្ហាញប្រអប់កូដបញ្ជាក់ និងសារជូនដំណឹងកំហុស
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
