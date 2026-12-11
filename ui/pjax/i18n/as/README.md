# নো-ৰিফ্ৰেছ SSG পৃষ্ঠা সফ্ট নেভিগেশ্যন আৰু আইলেণ্ড জীৱনচক্ৰ

`ui/link` আৰু Fetch + DOMParser-ভিত্তিক প্ৰগ্ৰেছিভ এনহান্সমেণ্ট PJAX ইঞ্জিন (কেৱল ৱেব-এণ্ডৰ বাবে)ঃ স্বয়ংক্ৰিয়ভাৱে একে-মূলৰ লক্ষ্য HTML টানি আনে, হেডাৰ ষ্টাইল আৰু প্ৰয়োজন অনুসৰি মডিউল স্ক্ৰিপ্ট সমন্বয় কৰে, পুৰণি পৃষ্ঠাৰ আইলেণ্ড আনমাউণ্ট কৰি নতুন পৃষ্ঠাৰ আইলেণ্ড মাউণ্ট কৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## এক্সপ'ৰ্ট ইণ্টাৰফেচ আৰু কনফিগাৰেচন কনষ্টেণ্ট

- `pjaxInit(conf_li)`ঃ `[[PJAX_XXX, val], ...]` অনুসৰি কনফিগাৰেচন পাছ কৰে (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` ঘূৰাই দিয়ে
- `pjaxHook(key, mountFn)`ঃ একাধিক এণ্ট্ৰি Bundle-ত পাৱাৰফুলভাৱে পৃষ্ঠা আইলেণ্ড মাউণ্ট কলবেক `mountFn(main, url, path, hash) => unmount` ৰেজিষ্টাৰ কৰে
- `pjaxGo(url)`ঃ প্ৰোগ্ৰামেটিকভাৱে সাইটৰ ভিতৰত নো-ৰিফ্ৰেছ নেভিগেশ্যন ট্ৰিগাৰ কৰে
