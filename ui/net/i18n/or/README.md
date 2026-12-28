# ସାଇଟ୍ ଅନୁରୋଧ କନଫିଗରେସନ୍

`webc add net` command ବ୍ୟବହାର କରି component install କରନ୍ତୁ, `init(url)` ଦ୍ୱାରା site request URL configure କରନ୍ତୁ।

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` complete HTTP କିମ୍ବା HTTPS URL string ଗ୍ରହଣ କରେ। Request path single `/` ରୁ ଆରମ୍ଭ ହୁଏ, ଯେପରିକି `apiUrl('/user')`। URL configure ନ କଲେ call କଲାବେଳେ error throw ହେବ।
- `setFetch(fn)` transport function `(url, init) => Promise<Response>` inject କରେ। `langFetch` send କରିବା ପୂର୍ବରୁ language header add କରେ।
- `setOnError(fn)` ର callback request URL ଏବଂ status code କିମ୍ବା error object receive କରେ। Intentional abort error callback trigger କରେ ନାହିଁ।
- Site ପରିତ୍ୟାଗ କଲାବେଳେ `offError()` call କରି callback unregister କରନ୍ତୁ, `unset()` call କରି URL unbind କରନ୍ତୁ।

## HTTP ଇଣ୍ଟରଫେସ୍ ରିଟର୍ଣ୍ନ୍ ମୂଲ୍ୟ

`apiUrl(path)` ସଂଯୋଜିତ ସମ୍ପୂର୍ଣ୍ଣ ୱେବ୍‌ସାଇଟ୍ ଠିକଣା ଷ୍ଟ୍ରିଙ୍ଗ୍ ଫେରାଏ। ନିମ୍ନଲିଖିତ ଅନୁରୋଧ ଫଙ୍କସନ୍‌ଗୁଡ଼ିକ ସମସ୍ତେ `(path, init?)` ଗ୍ରହଣ କରନ୍ତି, ଡିଫଲ୍ଟ ଭାବେ କ୍ରେଡେନ୍ସିଆଲ୍ ଓ ବର୍ତ୍ତମାନର ଭାଷା ହେଡ୍ ସହିତ। ଫଳାଫଳ ପଢ଼ିବାକୁ `await` ବ୍ୟବହାର କରନ୍ତୁ।

- `fReq` ମୂଳ `Response` ଫେରାଏ, ରେସ୍ପନ୍ସ ହେଡ୍ କିମ୍ବା ଷ୍ଟ୍ରିମ୍ ପଢ଼ିହେବ।
- `fTxt` ବଡ଼ି ଟେକ୍ସଟ୍ ଷ୍ଟ୍ରିଙ୍ଗ୍ ଫେରାଏ, ଖାଲି ବଡ଼ି ପାଇଁ ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗ୍ ଫେରାଏ।
- `fJson` ପାର୍ସ ହୋଇଥିବା JSON ମୂଲ୍ୟ ଫେରାଏ, ଖାଲି ବଡ଼ି ପାଇଁ `undefined` ଫେରାଏ, ଫର୍ମାଟ୍ ତ୍ରୁଟି ହେଲେ ପାର୍ସିଂ ଏକ୍ସେପ୍ସନ୍ ଥ୍ରୋ ହୁଏ।
- `fBin` `Uint8Array` ଫେରାଏ, କ୍ୟାପ୍ଚା ଭଳି ବାଇନାରି ଡାଟା ପଢ଼ିବା ପାଇଁ ଉପଯୁକ୍ତ।
- `fRaw` `[status, bytes]` ଫେରାଏ, ଯେଉଁଠାରେ ପ୍ରଥମଟି ସଂଖ୍ୟାତ୍ମକ ଷ୍ଟାଟସ୍ କୋଡ୍ ଏବଂ ଦ୍ୱିତୀୟଟି `Uint8Array`। ଏହା ଏକକୃତ HTTP ଷ୍ଟାଟସ୍ ଯାଞ୍ଚ ଏବଂ ତ୍ରୁଟି କଲ୍‌ବ୍ୟାକ୍‌କୁ ଛାଡ଼ିଯାଏ, ନେଟୱର୍କ ଏକ୍ସେପ୍ସନ୍ ସିଧାସଳଖ ଥ୍ରୋ ହୁଏ।

ପ୍ରଥମ ଚାରିଟି ଫଙ୍କସନ୍ `fReq` ର ତ୍ରୁଟି ପରିଚାଳନାକୁ ସାଧାରଣ ଭାବେ ବ୍ୟବହାର କରନ୍ତି। ନେଟୱର୍କ ଅନୁରୋଧ ବିଫଳ ହେଲେ ମୂଳ ତ୍ରୁଟି ଥ୍ରୋ ହୁଏ। HTTP ଷ୍ଟାଟସ୍ 2xx, 0, 301 କିମ୍ବା 304 ହେଲେ ରେସ୍ପନ୍ସ ଫେରାଏ, ଅନ୍ୟ ଷ୍ଟାଟସ୍‌ଗୁଡ଼ିକ ତ୍ରୁଟି କଲ୍‌ବ୍ୟାକ୍ ଟ୍ରିଗର୍ କରି ମୂଳ `Response` ଥ୍ରୋ କରେ।
