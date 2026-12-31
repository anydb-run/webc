# ক্লায়েন্ট রুটিং ও পেজ সুইচিং

চারটি আবশ্যক ফাংশন দিয়ে রুটিং ইনিশিয়ালাইজ করুন। বিকল্প আচরণ কনফিগার করার পর `mount(main)` কল করে মূল কনটেইনার বাইন্ড করুন এবং সাইট-অভ্যন্তরীণ লিংক ইন্টারসেপ্ট করা শুরু করুন।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## চারটি আবশ্যক ফাংশন

- `routeParse(pathname, hash)` ফেরত দেয় `[lang, out, hash, canonicalPath?]`—যথাক্রমে ভাষা, পেজ আইডেন্টিফায়ার, অ্যাঙ্কর এবং ক্যানোনিক্যাল পাথ।
- `pageLoad(lang, out, signal)` পেজের ডেটা আনে, ফেরত দেয় `[RT_OK, page_li, side_li?]`। পেজ না পাওয়া গেলে `[RT_NOT_FOUND, page_li]`, নেটওয়ার্ক ব্যর্থ হলে `[RT_NET_ERR, err]` ফেরত দেয়।
- `viewLoad(page_li, is_nf, signal)` ভিউ মডিউল লোড করে; `is_nf` নির্দেশ করে এটি 404 পেজ কি না।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ভিউ মাউন্ট করে এবং বর্তমান পেজের আনমাউন্ট ফাংশন ফেরত দিতে পারে।

## বিকল্প আচরণ

- `setKeepScroll(['ui/index'])` পেজ আইডেন্টিফায়ার অনুযায়ী স্ক্রোল পজিশন স্মরণ রাখার তালিকা নির্ধারণ করে। পেজ ছাড়ার সময় পাথ ও কোয়েরি প্যারামিটার অনুযায়ী পজিশন সেভ করে; সাধারণ লিংক দিয়ে ফিরে এলে ভিউ মাউন্টের পরেই পুনরুদ্ধার করে। অ্যাঙ্কারযুক্ত লিংক প্রাধান্য দিয়ে লক্ষ্যবস্তুতে পজিশন করে; ব্রাউজারের ফরোয়ার্ড ও ব্যাক বোতামেও ছাড়ার সময়ের পজিশন পুনরুদ্ধার হয়।
- `setSkip(prefix_li)` বাদ দেওয়া পাথের প্রিফিক্স নির্ধারণ করে। `setHashRoute(true)` অফলাইন অ্যাঙ্কর রুটিংয়ের জন্য ব্যবহার করুন। `setCache(false)` ও `setPrefetch(false)` যথাক্রমে পেজ ক্যাশ ও হোভার প্রিফেচ বন্ধ করে।
- `setOnStart(fn)` অনুরোধের আগে `fn(url)` চালায়; এটি লোড বাতিলের নির্দেশ দেওয়া ফাংশন ফেরত দিতে পারে। `setInitialCleanup(fn)` প্রাথমিক পেজের আনমাউন্ট লজিক প্রদান করে।
- `setOnSwap(fn)` ভিউ প্রতিস্থাপনের আগে `fn(page_li, side_li, route_li, is_nf, signal)` চালায়। `setOnDone(fn)` সম্পন্ন হওয়ার পরে `fn(url, canonicalPath, hash, is_nf)` চালায়। `setOnError(fn)` `fn(url, err)` গ্রহণ করে।

## পেজ অপারেশন

`go(url, force?)` নেভিগেশন শুরু করে; `curState()` বর্তমান অবস্থান পড়ে এবং `cacheClear()` ক্যাশ পরিষ্কার করে। অ্যাপ ছাড়ার সময় `unmount()` কল করুন—এতে অধীনস্থ অনুরোধ বাতিল, লিসেনার অপসারণ এবং বর্তমান পেজ আনমাউন্ট হবে।
