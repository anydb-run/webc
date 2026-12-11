# স্বচ্ছ ভাসমান ছিলিং নেভিগেচন বাৰ

স্বচ্ছ, ফ্ৰেমবিহীন দুয়োফালৰ স্লটযুক্ত নেভিগেচন বাৰ; ই `Lg` লেআউট টোকেন `--w-max` আৰু `--pad-x` শ্বেয়াৰ কৰি তলৰ কন্টেণ্টৰ সৈতে বাওঁ-সোঁফালে শাৰী মিলায়; স্ক্ৰ’ল কন্টেইনাৰত তললৈ স্ক্ৰ’ল কৰিলে স্বয়ংক্ৰিয়ভাৱে লুকাই যোৱা আৰু ওপৰলৈ স্ক্ৰ’ল কৰিলে ওপৰলৈ উঠি অহাৰ সুবিধা দিয়ে; লগতে `rx.hook(true)`-ভিত্তিক `[onNav, navEmit]` ৰপ্তানি কৰে, যাৰ জৰিয়তে সমগ্ৰ পৃষ্ঠাই `--nav-top` আদি বাহ্যিক ষ্টেটৰ সৈতে সমন্বয় কৰিব পাৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## পেৰামিটাৰ আৰু ৰপ্তানি

- ডিফল্ট এক্সপ'ৰ্ট `Nav(dom, scroll_view, onState)`: বাওঁ আৰু সোঁ স্লট মাউণ্ট কৰে আৰু স্ক্ৰল দেখুওৱা/লুকুওৱা লিচেনাৰ সংযুক্ত কৰে, আৰু `[left, right, unmount]` ঘূৰাই দিয়ে
- নামযুক্ত এক্সপ'ৰ্ট `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ইতিমধ্যে থকা নেভিগেশ্যন ন'ড বাইণ্ড কৰে আৰু দেখুওৱা/লুকুওৱা অৱস্থাৰ জাননীসমূহ শ্বেয়াৰ কৰে
