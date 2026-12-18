# সার্বজনীন নেটওয়ার্ক ও ইন্টারফেস কনফিগারেশন

`@i18n.site/icode/hix/net.js`-এর ভিত্তিতে হালকা সার্বজনীন কনফিগারেশন ও রিকোয়েস্ট-টুল মডিউল, `globalThis.fetch` পরিবর্তন করে না।

- `netConf(opt_li)`: `[কী-কনস্ট্যান্ট, মান]` টুপল তালিকা অনুসারে সার্বজনীন API প্রিফিক্স, ট্রান্সমিশন লেয়ার, ক্যাপচা প্রসেসর ও ত্রুটি-কলব্যাক কনফিগার করে
- `apiUrl(path)`: আপেক্ষিক পথকে সার্বজনীন `NET_API` (`CONF[NET_BASE]`) প্রিফিক্সের সাথে সংযুক্ত করে; পরম ঠিকানা অপরিবর্তিত ফেরত দেয়
- `fReq` / `fTxt` / `fJson` / `fBin`: ডিফল্টভাবে ক্রেডেনশিয়াল বহন করে এবং স্বয়ংক্রিয়ভাবে বর্তমান `@webc.site/i18n` ভাষার হেড `accept-language` সংযোজন করে; নেটওয়ার্ক বা অসফল স্ট্যাটাসে স্বয়ংক্রিয়ভাবে `NET_ON_ERR` ট্রিগার করে
- `fRaw(url, init)`: `apiUrl` সংযুক্ত করে, ক্রেডেনশিয়াল ও `accept-language` বহন করে এবং `[status, Uint8Array]` ফেরত দেয়; স্ট্যাটাস কোড নিজে আলাদা করতে চাওয়া বাইনারি ইন্টারঅ্যাকশন কম্পোনেন্টের জন্য
- `optPick(opt_li, key)`: `[[কী, মান], ...]` তালিকা থেকে পরে লেখা আগে-অবহিত ক্রমে কনফিগারেশন আইটেম পড়ে

## কনফিগারেশন আইটেমের কনস্ট্যান্ট

- `NET_API`: প্রধান API প্রিফিক্স, `set(NET_BASE, val)` দিয়ে লেখা হয়
- `NET_FETCH`: কাস্টম ট্রান্সমিশন ফাংশন `(url, init) => Promise<Response>`, `null` দিলে মূল `fetch` ফিরে যায়
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)`-এ নিবন্ধিত ক্যাপচা প্রসেসিং ফাংশন
- `NET_ON_ERR`: সার্বজনীন ত্রুটি-কলব্যাক `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// সার্বজনীন ইন্টারফেস প্রিফিক্স, ক্যাপচা পপ-আপ ও ত্রুটি-সংকেত কনফিগার করুন
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
