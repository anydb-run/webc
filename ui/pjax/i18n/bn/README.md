# শূন্য-রিফ্রেশ SSG পেজের সফট জাম্প ও আইল্যান্ড লাইফসাইকেল

`ui/link` এবং Fetch + DOMParser-ভিত্তিক প্রগ্রেসিভ এনহ্যান্সমেন্ট PJAX ইঞ্জিন (শুধুমাত্র ওয়েব সংস্করণে প্রযোজ্য): স্বয়ংক্রিয়ভাবে একই সোর্সের লক্ষ্য HTML টেনে আনা, হেডার স্টাইল ও প্রয়োজন অনুসারে মডিউল স্ক্রিপ্ট সিঙ্ক করা, পুরোনো পেজ আইল্যান্ড আনমাউন্ট করা এবং নতুন পেজ আইল্যান্ড মাউন্ট করা।

## ব্যবহারের উদাহরণ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## এক্সপোর্ট ইন্টারফেস ও কনফিগারেশন কনস্ট্যান্ট

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ফরম্যাটে কনফিগারেশন নেয় (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), এবং `[go, unmount]` রিটার্ন করে
- `pjaxHook(key, mountFn)`: একাধিক এন্ট্রি Bundle-জুড়ে পেজ আইল্যান্ড মাউন্ট ক্যাবেক `mountFn(main, url, path, hash) => unmount` ইডিয়াম্পটেন্টভাবে রেজিস্টার করে
- `pjaxGo(url)`: প্রোগ্রামেটিকভাবে সাইটের ভেতরে রিফ্রেশহীন নেভিগেশন ট্রিগার করে
