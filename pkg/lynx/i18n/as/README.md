# @webc.site/lynx

React-বিহীন [Lynx](https://lynxjs.org/)-ৰ অধস্তত Element PAPI আৱৰণ আৰু দ্বি-থ্ৰেড বহুভাষিক ব্ৰিজ লাইব্ৰেৰী।

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)-ৰ সৈতে স্বাক্ষৰ-সামঞ্জস্যপূৰ্ণ ন’ড প্ৰিমিটিভ প্ৰদান কৰে, যাৰ ফলত একে কম্প’নেণ্ট ক’ড ফ্ৰেমৱৰ্ক ৰানটাইম স্তৰ নোহোৱাকৈ পোনপটীয়াকৈ `main.lynx.bundle`-লৈ কম্পাইল কৰিব পাৰি।

## ব্যৱহাৰ

ডেম’টি [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)-ৰ পৰা লোৱা হৈছে:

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

// ক্ৰছ-প্লেটফৰ্ম কাউণ্টাৰ ভিউ Lynx পৃষ্ঠাৰ ৰুট ন’ডত মাউণ্ট কৰক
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

মেইন থ্ৰেড আৰু বেকগ্ৰাউণ্ড থ্ৰেড আৰম্ভ কৰাৰ সময়ত ক্ৰমে `mtsI18nBind`, `btsI18nBind` আৰু `eventDispatch` সংযোগ কৰি ৰেণ্ডাৰিং আৰু প্ৰয়োজন অনুসৰি ডেটা টানি অনা সম্পূৰ্ণ কৰিব পাৰি:

```js
globalThis.__webcEvent = eventDispatch
```

## ইণ্টাৰফেচ

### ন’ড আৰু ইভেণ্ট প্ৰিমিটিভ

ডিফ’ল্ট এণ্ট্ৰিপইণ্টে Web পক্ষৰ সৈতে স্বাক্ষৰ-সামঞ্জস্যপূৰ্ণ প্ৰিমিটিভ সংগ্ৰহ এক্সপ’ৰ্ট কৰে:

- ন’ড সৃষ্টি: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement`-লৈ মেপ), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) আৰু `$root()`
- ন’ড আপডেট: `$txt(el, text)` (আভ্যন্তৰীণভাৱে `WeakMap` ব্যৱহাৰ কৰি `__CreateText` আৰু `__CreateRawText` ৰাখে আৰু মাইক্ৰ’টাস্ক ৰিফ্ৰেশত একত্ৰিত কৰে), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ইভেণ্ট ব্যৱস্থা: `$on(el, evt, fn)`-এ টোকেন আৰু কলবেক সংগ্ৰহৰ ভিত্তিত `__AddEvent` মাল্টিপ্লেক্স কৰে (`click`-ক `tap`-লৈ মেপ কৰে); `eventDispatch(token, evt_data)`-এ গ্লোবেল এণ্ট্ৰিপইণ্টৰ পৰা প্ৰেৰিত ইভেণ্ট পঞ্জীয়নকৃত কলবেকসমূহলৈ ফৰৱাৰ্ড কৰে
- প্লেচহোল্ডাৰ সামঞ্জস্যতা: `$esc()`-এ এটা খালী অপাৰেচন আনবাইণ্ড ফাংচন ঘূৰাই দিয়ে, যাৰ ফলত বিজনেছ ক’ডে নিৰৱিঘ্নে ইয়াক কল কৰিব পাৰে

### পৃষ্ঠাৰ জীৱনচক্ৰ আৰু ৰিফ্ৰেশ

`@webc.site/lynx/page.js`-ৰ পৰা ইম্প’ৰ্ট কৰক:

- `pageInit(page)`: পৃষ্ঠাৰ ৰুট ন’ড `PAGE` আৰু `__GetElementUniqueID` আইডেণ্টিফায়াৰ ৰেকৰ্ড কৰে
- `renderFlagSet(flag)`: প্ৰথম ফ্ৰেমৰ ছিংক্ৰনাছ ৰেণ্ডাৰিং পৰ্যায়ত আছে নে নাই সেয়া চিহ্নিত কৰে; এই সময়ছোৱাত অতিৰিক্ত মাইক্ৰ’টাস্ক ৰিফ্ৰেশ ৰৈ নাথাকে
- `flushSchedule()` / `flushNow()`: মাইক্ৰ’টাস্কৰ জৰিয়তে একাধিক DOM প্ৰিমিটিভ পৰিৱৰ্তন একত্ৰিত কৰি একেবাৰে `__FlushElementTree` কল কৰে

### দ্বি-থ্ৰেড ভাষা-পেকেজ ব্ৰিজ

`@webc.site/lynx/bridge.js`-ৰ পৰা ইম্প’ৰ্ট কৰক (কনষ্টেণ্ট নাম `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js`-ত সংজ্ঞায়িত):

- `mtsI18nBind(onMessage, i18nApply)`: মেইন থ্ৰেডত `webc:i18n:data` লিছেন কৰে; ভাষা-পেকেজ পোৱাৰ পিছত ৰানটাইম কেছত লিখি পৃষ্ঠা ৰিফ্ৰেশ ট্ৰিগাৰ কৰে
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: বেকগ্ৰাউণ্ড থ্ৰেডত `webc:i18n:load` লিছেন কৰে, `lang_map` অনুসৰি সংশ্লিষ্ট ভাষাৰ কম্পেক্ট JSON পেকেজ অনুৰোধ কৰি মেইন থ্ৰেডলৈ ঘূৰাই পঠিয়ায়

### clipWrite

`@webc.site/lynx/clip.js`-ৰ পৰা ইম্প’ৰ্ট কৰি `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`-ৰ জৰিয়তে হোষ্টৰ ক্লিপব’ৰ্ডত বিষয়বস্তু লিখে।

### scrollBind

`@webc.site/lynx/scroll.js`-ৰ পৰা ইম্প’ৰ্ট কৰক:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-ৰ স্ক্ৰ’ল দিশ সেট কৰে আৰু ছিষ্টেম স্ক্ৰ’লবাৰ লুকুৱায়; `scroll` আৰু `contentsizechanged` ইভেণ্ট লিছেন কৰি স্লাইডাৰৰ অৱস্থান আৰু স্বচ্ছতা ছিংক কৰে, আৰু `[sync, unmount]` ঘূৰাই দিয়ে।
