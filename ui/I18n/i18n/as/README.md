# বহুভাষিক সুইচ বুটাম আৰু ভাৰ্চুৱেল স্ক্ৰ’লিং নিৰ্বাচন পপ-আপ

`@i18n.site/lang` ভাষাৰ তালিকা একত্ৰিত কৰি, `Box` আৰু `Scroll`-ৰ সৈতে মিলাই বিনা-ৰিফ্ৰেছ ভাষা সলনিৰ অভিজ্ঞতা প্ৰদান কৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ইণ্টাৰফেইচৰ বিৱৰণী

- ডিফল্টভাৱে `I18n(dom, code_li, pop_dom, onPick)` এক্সপ’ৰ্ট কৰে: ভাষাৰ আইকন বুটামটো মাউণ্ট কৰে আৰু `unmount()` ৰিটাৰ্ন কৰে
- নাম দিয়া ৰপ্তানি `i18nOpen(pop_dom, code_li, onPick, onClose)`：পোনপটীয়াকৈ ভাষা-নিৰ্বাচন উইণ্ড’ খোলে
