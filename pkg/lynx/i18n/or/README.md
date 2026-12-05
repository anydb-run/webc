# @webc.site/lynx

React ବିନା [Lynx](https://lynxjs.org/)-ର ନୀମ୍ନସ୍ତର Element PAPI ଏଞ୍ଚ୍ୟୁଲେସନ୍ ଏବଂ ଡୁଆଲ୍-ଥ୍ରେଡ୍ ବହୁଭାଷା ବ୍ରିଜ୍ ଲାଇବ୍ରେରି।

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ସହିତ ସମାନ ସାଇନେଚରର ନୋଡ୍ ପ୍ରିମିଟିଭ୍ ପ୍ରଦାନ କରେ, ଯାହାଦ୍ୱାରା ସମାନ କମ୍ପୋନେଣ୍ଟ କୋଡ୍‌କୁ ଫ୍ରେମ୍‌ୱାର୍କ ରନ୍‌ଟାଇମ୍ ସ୍ତର ବିନା ସିଧାସଳଖ `main.lynx.bundle` ରୂପେ କମ୍ପାଇଲ୍ କରାଯାଇପାରିବ।

## ବ୍ୟବହାର

ଡେମୋଟି [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)ରୁ ନିଆଯାଇଛି:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// କ୍ରସ୍-ପ୍ଲାଟଫର୍ମ କାଉଣ୍ଟର୍ ଭ୍ୟୁକୁ Lynx ପେଜ୍‌ର ରୁଟ୍ ନୋଡ୍‌ରେ ମାଉଣ୍ଟ କରନ୍ତୁ
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

ମୁଖ୍ୟ ଥ୍ରେଡ୍ ଓ ବ୍ୟାକ୍‌ଗ୍ରାଉଣ୍ଡ ଥ୍ରେଡ୍ ଆରମ୍ଭ ହେଲେ ଯଥାକ୍ରମେ `mtsI18nBind`, `btsI18nBind` ଏବଂ `eventDispatch` ସହ ସଂଯୋଗ କରି ରେଣ୍ଡରିଂ ଓ ଆବଶ୍ୟକତା ଅନୁସାରେ ଡାଟା ଲାଗୁ କରିବା ସମ୍ପୂର୍ଣ୍ଣ କରାଯାଇପାରେ:

```js
globalThis.__webcEvent = eventDispatch
```

## ଇଣ୍ଟରଫେସ୍

### ନୋଡ୍ ଓ ଇଭେଣ୍ଟ ପ୍ରିମିଟିଭ୍

ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରି Web ପାର୍ଶ୍ୱ ସହ ସମାନ ସାଇନେଚରର ପ୍ରିମିଟିଭ୍ ସେଟ୍ ଏକ୍ସପୋର୍ଟ କରେ:

- ନୋଡ୍ ସୃଷ୍ଟି: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` ଟିକୁ ମ୍ୟାପ୍), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ଏବଂ `$root()`
- ନୋଡ୍ ଅପଡେଟ୍: `$txt(el, text)` (ଅଭ୍ୟନ୍ତରରେ `WeakMap` ଦ୍ୱାରା `__CreateText` ଓ `__CreateRawText`କୁ ରଖି ମାଇକ୍ରୋଟାସ୍କ ରିଫ୍ରେସରେ ମିଶାଏ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ଇଭେଣ୍ଟ ଯାନ୍ତ୍ରିକ: `$on(el, evt, fn)` ଟୋକେନ୍ ଓ କଲବ୍ୟାକ୍ ସେଟ୍ ଆଧାରରେ `__AddEvent`କୁ ମଲ୍ଟିପ୍ଲେକ୍ସ କରେ (`click`କୁ `tap`ରେ ମ୍ୟାପ୍ କରେ); `eventDispatch(token, evt_data)` ଗ୍ଲୋବାଲ୍ ଏଣ୍ଟ୍ରି ଦ୍ୱାରା ପଠାଇ ପଞ୍ଜୀକୃତ କଲବ୍ୟାକ୍‌ଗୁଡ଼ିକୁ ଟ୍ରିଗର କରେ
- ପ୍ଲେସ୍ହୋଲ୍ଡର ସୁସଙ୍ଗତତା: `$esc()` ଏକ ନୋ-ଅପ୍ ଅନବାଇଣ୍ଡ ଫଙ୍କସନ୍ ଫେରାଏ, ଯାହାଦ୍ୱାରା ବ୍ୟବସାୟିକ କୋଡ୍ ଏହାକୁ ବିନା ସର୍ତ୍ତରେ କଲ୍ କରିପାରିବ

### ପେଜ୍ ଜୀବନଚକ୍ର ଓ ରିଫ୍ରେସ

`@webc.site/lynx/page.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `pageInit(page)`: ପେଜ୍ ରୁଟ୍ ନୋଡ୍ `PAGE` ଏବଂ `__GetElementUniqueID` ଚିହ୍ନକୁ ରେକର୍ଡ କରେ
- `renderFlagSet(flag)`: ପ୍ରଥମ ଫ୍ରେମ୍ ସିଙ୍କ୍ରୋନସ୍ ରେଣ୍ଡରିଂ ପର୍ଯ୍ୟାୟରେ ଅଛି କି ନାହିଁ ସେହି ଫ୍ଲାଗ୍ ସେଟ୍ କରେ; ଏହି ସମୟରେ ଅତିରିକ୍ତ ମାଇକ୍ରୋଟାସ୍କ ରିଫ୍ରେସ୍ କ୍ୟୁ ହୁଏ ନାହିଁ
- `flushSchedule()` / `flushNow()`: ମାଇକ୍ରୋଟାସ୍କ ମାଧ୍ୟମରେ ଏକାଧିକ DOM ପ୍ରିମିଟିଭ୍ ପରିବର୍ତ୍ତନକୁ ଏକତ୍ର କରି ଏକକ ଭାବେ `__FlushElementTree`କୁ କଲ୍ କରେ

### ଡୁଆଲ୍-ଥ୍ରେଡ୍ ଭାଷା-ପ୍ୟାକ୍ ବ୍ରିଜ୍

`@webc.site/lynx/bridge.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ (କନଷ୍ଟାଣ୍ଟ ନାମ `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js`ରେ ପରିଭାଷିତ):

- `mtsI18nBind(onMessage, i18nApply)`: ମୁଖ୍ୟ ଥ୍ରେଡ୍‌ରେ `webc:i18n:data` ଲିସେନ୍ କରେ; ଭାଷା-ପ୍ୟାକ୍ ପାଇବା ପରେ ରନ୍‌ଟାଇମ୍ କ୍ୟାଶ୍‌ରେ ଲେଖି ପେଜ୍ ରିଫ୍ରେସ୍ ଟ୍ରିଗର କରେ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ବ୍ୟାକ୍‌ଗ୍ରାଉଣ୍ଡ ଥ୍ରେଡ୍‌ରେ `webc:i18n:load` ଲିସେନ୍ କରେ, `lang_map` ଅନୁସାରେ ସମ୍ପୃକ୍ତ ଭାଷାର କମ୍ପାକ୍ଟ JSON ପ୍ୟାକ୍ ଅନୁରୋଧ କରି ମୁଖ୍ୟ ଥ୍ରେଡ୍‌କୁ ଫେରାଇ ଦିଏ

### clipWrite

`@webc.site/lynx/clip.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ମାଧ୍ୟମରେ ହୋଷ୍ଟକୁ କ୍ଲିପ୍‌ବୋର୍ଡ କଣ୍ଟେଣ୍ଟ ଲେଖାଯାଏ।

### scrollBind

`@webc.site/lynx/scroll.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`ର ସ୍କ୍ରୋଲ୍ ଦିଗ ସେଟ୍ କରେ ଏବଂ ସିଷ୍ଟମ୍ ସ୍କ୍ରୋଲ୍ ବାର୍‌କୁ ଲୁଚାଏ, `scroll` ଓ `contentsizechanged` ଇଭେଣ୍ଟ ଲିସେନ୍ କରି ସ୍ଲିକର ସ୍ଥାନ ଓ ସ୍ୱଚ୍ଛତାକୁ ସିଙ୍କ୍ କରେ, ଏବଂ `[sync, unmount]` ଫେରାଏ।
