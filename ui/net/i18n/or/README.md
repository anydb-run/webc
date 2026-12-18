# ସାର୍ବଜନୀନ ନେଟୱର୍କ ଓ ଇଣ୍ଟରଫେସ୍ କନଫିଗରେସନ୍

`@i18n.site/icode/hix/net.js` ଉପରେ ଆଧାରିତ ହାଲୁକା ସାର୍ବଜନୀନ କନଫିଗରେସନ୍ ଓ ଅନୁରୋଧ ଉପକରଣ ମଡ୍ୟୁଲ୍, `globalThis.fetch`କୁ ପରିବର୍ତ୍ତନ କରେ ନାହିଁ।

- `netConf(opt_li)`: `[କୀ ସ୍ଥିରାଙ୍କ, ମୂଲ୍ୟ]` ଟୁପଲ୍ ତାଲିକା ଅନୁସାରେ ସାର୍ବଜନୀନ API ପ୍ରିଫିକ୍ସ, ଟ୍ରାନ୍ସମିସନ୍ ଲେୟର, କ୍ୟାପ୍ଚା ପ୍ରକ୍ରିୟାକର୍ତ୍ତା ଓ ତ୍ରୁଟି କଲବ୍ୟାକ୍ ସେଟ୍ କରେ
- `apiUrl(path)`: ସାପେକ୍ଷ ପଥକୁ ସାର୍ବଜନୀନ `NET_API`（`CONF[NET_BASE]`）ପ୍ରିଫିକ୍ସ ସହ ଯୋଡ଼େ, ପୂର୍ଣ୍ଣାଙ୍ଗ ଠିକଣା ଯଥାତଃ ଫେରାଏ
- `fReq` / `fTxt` / `fJson` / `fBin`: ଡିଫଲ୍ଟରେ କ୍ରେଡେନ୍ସିଆଲ୍ ସହ ଏବଂ ବର୍ତ୍ତମାନର `@webc.site/i18n` ଭାଷା ହେଡର୍ `accept-language` ସ୍ୱୟଂଚାଳିତ ଭାବେ ସଂଲଗ୍ନ କରେ, ନେଟୱର୍କ କିମ୍ବା ଅସଫଳ ସ୍ଥିତିରେ `NET_ON_ERR` ସ୍ୱୟଂଚାଳିତ ଭାବେ ଟ୍ରିଗର୍ କରେ
- `fRaw(url, init)`: `apiUrl` ଯୋଡ଼ି, କ୍ରେଡେନ୍ସିଆଲ୍ ଓ `accept-language` ସହ `[status, Uint8Array]` ଫେରାଏ, ସ୍ୱୟଂ ସ୍ଥିତି କୋଡ୍ ପୃଥକ କରିବା ଆବଶ୍ୟକ ଥିବା ବାଇନାରି ଇଣ୍ଟରାକ୍ସନ୍ କମ୍ପୋନେଣ୍ଟ ପାଇଁ ବ୍ୟବହୃତ
- `optPick(opt_li, key)`: `[[କୀ, ମୂଲ୍ୟ], ...]` ତାଲିକାରୁ ଅନ୍ତିମ ଲେଖା ଅଭିଜୀବ୍ନ କ୍ରମ ଅନୁସାରେ କନଫିଗ୍ ଆଇଟମ୍ ପଢ଼ିଆଏ

## କନଫିଗରେସନ୍ ଆଇଟମ୍ ସ୍ଥିରାଙ୍କ

- `NET_API`: ମୁଖ୍ୟ API ପ୍ରିଫିକ୍ସ, `set(NET_BASE, val)` ମାଧ୍ୟମରେ ଲେଖାଯାଏ
- `NET_FETCH`: କଷ୍ଟମ୍ ଟ୍ରାନ୍ସମିସନ୍ ଫଙ୍କସନ୍ `(url, init) => Promise<Response>`, `null` ଦେଲେ ମୂଳ `fetch` ପୁନରୁଦ୍ଧାର ହୁଏ
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` ପାଇଁ ପଞ୍ଜୀକୃତ କ୍ୟାପ୍ଚା ପ୍ରକ୍ରିୟାକରଣ ଫଙ୍କସନ୍
- `NET_ON_ERR`: ସାର୍ବଜନୀନ ତ୍ରୁଟି କଲବ୍ୟାକ୍ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// ସାର୍ବଜନୀନ ଇଣ୍ଟରଫେସ୍ ପ୍ରିଫିକ୍ସ, କ୍ୟାପ୍ଚା ପପ-ଅପ୍ ଓ ତ୍ରୁଟି ସୂଚନା ସେଟ୍ କରନ୍ତୁ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
