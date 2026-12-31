# ক্লায়েণ্ট-পক্ষ ৰুটিং আৰু পৃষ্ঠা সলনি

চাৰিটা আৱশ্যকীয় ফাংচন ব্যৱহাৰ কৰি ৰুটিং আৰম্ভ কৰক। বৈকল্পিক আচৰণ কনফিগাৰ কৰাৰ পিছত `mount(main)` কল কৰি মূল কণ্টেইনাৰটো বেণ্ড কৰক আৰু সাইটৰ ভিতৰৰ লিংকসমূহ ইণ্টাৰচেপ্ট কৰিবলৈ আৰম্ভ কৰক।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## চাৰিটা আৱশ্যকীয় ফাংচন

- `routeParse(pathname, hash)`-এ `[lang, out, hash, canonicalPath?]` ৰিটাৰ্ন কৰে; ক্ৰমে ইয়াত ভাষা, পৃষ্ঠাৰ পৰিচয়, এংকৰ আৰু কেননিকেল পাথ থাকে।
- `pageLoad(lang, out, signal)`-এ পৃষ্ঠাৰ ডেটা আহৰণ কৰি `[RT_OK, page_li, side_li?]` ৰিটাৰ্ন কৰে। পৃষ্ঠা নাপালে `[RT_NOT_FOUND, page_li]` আৰু নেটৱৰ্ক বিফল হ'লে `[RT_NET_ERR, err]` ৰিটাৰ্ন কৰে।
- `viewLoad(page_li, is_nf, signal)`-এ ভিউ মডিউল লোড কৰে; `is_nf`-এ ইয়াটো 404 পৃষ্ঠা নে নহয় সেয়া নিৰ্দেশ কৰে।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)`-এ ভিউ মাউণ্ট কৰে আৰু বৰ্তমান পৃষ্ঠাটোৰ আনমাউণ্ট ফাংচন ৰিটাৰ্ন কৰিব পাৰে।

## বৈকল্পিক আচৰণ

- `setKeepScroll(['ui/index'])`-এ পৃষ্ঠাৰ পৰিচয় অনুসৰি স্ক্ৰ'লৰ অৱস্থান মনত ৰাখিবলগীয়া তালিকা নিৰ্ধাৰণ কৰে। পৃষ্ঠা এৰি যাওঁতে পাথ আৰু কুৱেৰী পেৰামিটাৰ অনুসৰি অৱস্থান সংৰক্ষণ কৰা হয়; সাধাৰণ লিংকৰ জৰিয়তে ঘূৰি অহাৰ সময়ত ভিউ মাউণ্ট হোৱাৰ লগে লগেই সেই অৱস্থান পুনৰুদ্ধাৰ কৰা হয়। এংকৰযুক্ত লিংকে প্ৰথমে লক্ষ্য স্থানলৈ স্থানান্তৰিত কৰে; ব্ৰাউজাৰৰ ফৰৱাৰ্ড আৰু বেক ক্ৰিয়াইও পৃষ্ঠা এৰি যাওঁতে থকা অৱস্থান পুনৰুদ্ধাৰ কৰে।
- `setSkip(prefix_li)`-এ বাদ দিবলগীয়া পাথৰ প্ৰিফিক্স নিৰ্ধাৰণ কৰে। `setHashRoute(true)` অফলাইন এংকৰ ৰুটিংৰ বাবে ব্যৱহাৰ কৰা হয়। `setCache(false)` আৰু `setPrefetch(false)`-এ ক্ৰমে পৃষ্ঠা কেছ আৰু হ'ভাৰ প্ৰিফেচ বন্ধ কৰে।
- `setOnStart(fn)`-এ অনুৰোধৰ আগতে `fn(url)` চলায়; ই লোড বন্ধ কৰাৰ সূচনা হিচাপে এটা ফাংচন ৰিটাৰ্ন কৰিব পাৰে। `setInitialCleanup(fn)`-এ প্ৰাৰম্ভিক পৃষ্ঠাৰ আনমাউণ্ট লজিক প্ৰদান কৰে।
- `setOnSwap(fn)`-এ ভিউ সলনি হোৱাৰ আগতে `fn(page_li, side_li, route_li, is_nf, signal)` চলায়। `setOnDone(fn)`-এ সম্পূৰ্ণ হোৱাৰ পিছত `fn(url, canonicalPath, hash, is_nf)` চলায়। `setOnError(fn)`-এ `fn(url, err)` গ্ৰহণ কৰে।

## পৃষ্ঠা ক্ৰিয়া

`go(url, force?)`-এ নেভিগেচন আৰম্ভ কৰে; `curState()`-এ বৰ্তমানৰ অৱস্থান পঢ়ে আৰু `cacheClear()`-এ কেছ মচি পেলায়। এপ্লিকেচন এৰি যাওঁতে `unmount()` কল কৰক—ই চলি থকা অনুৰোধসমূহ বন্ধ কৰে, লিছেনাৰসমূহ আঁতৰায় আৰু বৰ্তমানৰ পৃষ্ঠাটো আনমাউণ্ট কৰে।
