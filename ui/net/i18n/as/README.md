# সামগ্ৰিক নেটৱৰ্ক আৰু ইণ্টাৰফেছ কনফিগাৰেচন

`@i18n.site/icode/hix/net.js`-ৰ ওপৰত ভিত্তি কৰা পাতল সামগ্ৰিক কনফিগাৰেচন আৰু অনুৰোধ সঁজুলি মডিউল, `globalThis.fetch` সলনি নকৰে।

- `netConf(opt_li)`:`[কী-কনষ্টেণ্ট, মান]` টুপলৰ তালিকা অনুসৰি সামগ্ৰিক API প্ৰিফিক্স, ট্ৰান্সমিছন লেয়াৰ, কাপচা প্ৰচেছাৰ আৰু ত্ৰুটি কলবেক কনফিগাৰ কৰে
- `apiUrl(path)`:আপেক্ষিক পাথক সামগ্ৰিক `NET_API`（`CONF[NET_BASE]`）প্ৰিফিক্সত সংযোজন কৰে, পূৰ্ণ ঠিকনা অৱস্থানমতে ঘূৰাই দিয়ে
- `fReq` / `fTxt` / `fJson` / `fBin`:ডিফল্টতে ক্ৰেডেনচিয়েল লগত লৈ বৰ্তমান `@webc.site/i18n` ভাষা হেডাৰ `accept-language` স্বয়ংক্ৰিয়ভাৱে সংযোজন কৰে; নেটৱৰ্ক বা সফল নোহোৱা স্থিতিত স্বয়ংক্ৰিয়ভাৱে `NET_ON_ERR` ট্ৰিগাৰ কৰে
- `fRaw(url, init)`: `apiUrl` সংযোজন কৰি ক্ৰেডেনচিয়েল আৰু `accept-language` লগত লৈ `[status, Uint8Array]` ঘূৰাই দিয়ে; স্থিতি-কোড নিজে পৃথক কৰিবলগীয়া বাইনেৰী ইণ্টাৰেক্টিভ কম্প'নেণ্টৰ বাবে ব্যৱহাৰযোগ্য
- `optPick(opt_li, key)`: `[[কী, মান], ...]` তালিকাৰ পৰা পিছত লিখাৰ ক্ৰমত পঢ়া কনফিগাৰেচন আইটেম

## কনফিগাৰেচন আইটেমৰ কনষ্টেণ্টসমূহ

- `NET_API`:মুখ্য API প্ৰিফিক্স, `set(NET_BASE, val)`-ত লিখা হয়
- `NET_FETCH`:কাষ্টম ট্ৰান্সমিছন ফাংচন `(url, init) => Promise<Response>`; `null` পাঠালে মূল `fetch`-লৈ ঘূৰি যায়
- `NET_ON_CAPTCHA`:`set(ON_CAPTCHA, fn)`-ত ৰেজিষ্টাৰ কৰা কাপচা প্ৰসেসিং ফাংচন
- `NET_ON_ERR`:সামগ্ৰিক ত্ৰুটি কলবেক `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// সামগ্ৰিক ইণ্টাৰফেছ প্ৰিফিক্স, কাপচা পপ-আপ আৰু ত্ৰুটি সূচনা কনফিগাৰ কৰক
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
