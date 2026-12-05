# @webc.site/lynx

React-বিহীন [Lynx](https://lynxjs.org/)-এর অধস্তন Element PAPI আবরণ এবং ডুয়াল-থ্রেড বহুভাষা ব্রিজ লাইব্রেরি।

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)-এর সঙ্গে স্বাক্ষর-সামঞ্জস্যপূর্ণ নোড প্রিমিটিভ প্রদান করে, যাতে একই কম্পোনেন্ট কোড ফ্রেমওয়ার্ক রানটাইম ছাড়াই সরাসরি `main.lynx.bundle`-এ কম্পাইল করা যায়।

## ব্যবহার

ডেমোটি [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) থেকে নেওয়া হয়েছে:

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

// ক্রস-প্ল্যাটফর্ম কাউন্টার ভিউটি Lynx পেজের রুট নোডে মাউন্ট করুন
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

মূল থ্রেড ও ব্যাকগ্রাউন্ড থ্রেড চালু হওয়ার সময় যথাক্রমে `mtsI18nBind`, `btsI18nBind` এবং `eventDispatch` সংযুক্ত করে রেন্ডারিং ও প্রয়োজন অনুযায়ী ডেটা টানা সম্পন্ন করা যায়:

```js
globalThis.__webcEvent = eventDispatch
```

## ইন্টারফেস

### নোড ও ইভেন্ট প্রিমিটিভ

ডিফল্ট এন্ট্রি থেকে Web সংস্করণের সঙ্গে স্বাক্ষর-সামঞ্জস্যপূর্ণ প্রিমিটিভ সেট রপ্তানি করা হয়:

- নোড তৈরি: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement`-এ ম্যাপ করা হয়), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) এবং `$root()`
- নোড আপডেট: `$txt(el, text)` (অভ্যন্তরীণভাবে `WeakMap` ব্যবহার করে `__CreateText` ও `__CreateRawText` রক্ষণাবেক্ষণ করে এবং মাইক্রোটাস্ক রিফ্রেশে একীভূত করে), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ইভেন্ট ব্যবস্থা: `$on(el, evt, fn)` টোকেন ও কলব্যাক সেটের ভিত্তিতে `__AddEvent` মাল্টিপ্লেক্স করে (`click`-কে `tap`-এ ম্যাপ করে); `eventDispatch(token, evt_data)` গ্লোবাল এন্ট্রি থেকে রেজিস্টার্ড কলব্যাকগুলো ফরোয়ার্ড করে ট্রিগার করে
- প্লেসহোল্ডার সামঞ্জস্যতা: `$esc()` একটি খালি অপারেশন আনবাইন্ড ফাংশন ফেরত দেয়, যাতে ব্যবসায়িক কোড নিঃশর্তভাবে এটি ডাকতে পারে

### পেজের জীবনচক্র ও রিফ্রেশ

`@webc.site/lynx/page.js` থেকে ইমপোর্ট করুন:

- `pageInit(page)`: পেজের রুট নোড `PAGE` এবং `__GetElementUniqueID` আইডেন্টিফায়ার রেকর্ড করে
- `renderFlagSet(flag)`: প্রথম ফ্রেমের সিঙ্ক্রোনাস রেন্ডারিং পর্যায়ে রয়েছে কি না তা চিহ্নিত করে; এই সময় অতিরিক্ত মাইক্রোটাস্ক রিফ্রেশ কিউ করা হয় না
- `flushSchedule()` / `flushNow()`: মাইক্রোটাস্কের মাধ্যমে একাধিক DOM প্রিমিটিভ পরিবর্তন একত্র করে এবং এককভাবে `__FlushElementTree` কল করে

### ডুয়াল-থ্রেড ভাষা-প্যাকেজ ব্রিজ

`@webc.site/lynx/bridge.js` থেকে ইমপোর্ট করুন (কনস্ট্যান্টের নাম `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js`-এ সংজ্ঞায়িত):

- `mtsI18nBind(onMessage, i18nApply)`: মূল থ্রেডে `webc:i18n:data` লিসেন করে; ভাষা-প্যাকেজ পাওয়ার পর রানটাইম ক্যাশেতে লিখে এবং পেজ রিফ্রেশ ট্রিগার করে
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ব্যাকগ্রাউন্ড থ্রেডে `webc:i18n:load` লিসেন করে, `lang_map` অনুযায়ী সংশ্লিষ্ট ভাষার কম্প্যাক্ট JSON প্যাকেজ অনুরোধ করে এবং মূল থ্রেডে ফেরত পাঠায়

### clipWrite

`@webc.site/lynx/clip.js` থেকে ইমপোর্ট করে, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ব্যবহার করে হোস্টের ক্লিপবোর্ডে কনটেন্ট লিখুন।

### scrollBind

`@webc.site/lynx/scroll.js` থেকে ইমপোর্ট করুন:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-এর স্ক্রোলিং দিক সেট করে এবং সিস্টেমের স্ক্রোলবার লুকিয়ে দেয়; `scroll` ও `contentsizechanged` ইভেন্ট লিসেন করে স্লাইডারের অবস্থান ও স্বচ্ছতা সিঙ্ক করে, এবং `[sync, unmount]` ফেরত দেয়।
