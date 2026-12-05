# বহুভাষিক পরিবর্তন বোতাম ও ভার্চুয়াল স্ক্রলিং নির্বাচন পপআপ

`@i18n.site/lang` ভাষা তালিকা ইন্টিগ্রিটি এবং `Box` ও `Scroll` ব্যবহার করে রিফ্রেশ ছাড়াই ভাষা পরিবর্তনের অভিজ্ঞতা প্রদান করা হয়।

## ব্যবহারের উদাহরণ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ইন্টারফেস বর্ণনা

- ডিফল্ট এক্সপোর্ট `I18n(dom, code_li, pop_dom, onPick)`: ভাষা আইকন বোতাম মাউন্ট করে এবং `unmount()` ফিরিয়ে দেয়
- নামিত এক্সপোর্ট `i18nOpen(pop_dom, code_li, onPick, onClose)`: সরাসরি ভাষা নির্বাচন উইন্ডো প্রদর্শন করে
