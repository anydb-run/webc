# ৰচনাৰ বিষয়বস্তুৰ ৰূপৰেখা নেভিগেচন

`Menu` আৰু `scrollSpy`-ৰ সংযোজনৰ ভিত্তিত নিৰ্মিত সোঁফালে ভাসমান ৰূপৰেখা কম্পোনেণ্ট; ই ৰচনাৰ কণ্টেইনাৰৰ পৰা স্বয়ংক্ৰিয়ভাৱে `id` থকা শিৰোনামসমূহ স্কেন কৰা, স্ক্ৰ'লৰ লগত সমন্বয় কৰি হাইলাইট কৰা আৰু SSG-ৰ স্থিৰ বিষয়বস্তুৰ তালিকা প্ৰত্যক্ষভাৱে হাইড্ৰেট কৰাৰ সুবিধা দিয়ে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-ত স্বয়ংক্ৰিয় স্কেনিং আৰু ৰেণ্ডাৰিং
const [setSource, setTitle, unmount] = Toc(aside, 'সূচী', spyScan(article_el))

// SSG-ত স্থিৰ হাইড্ৰেচন
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## পেৰামিটাৰ আৰু এক্সপ'ৰ্ট

- ডিফল্ট এক্সপ'ৰ্ট `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` স্থিৰভাৱে `[[id, label, level, el?], ...]` এৰে, `spyScan`-ৰ আউটপুটৰ সৈতে সৰিকৈ; `[setSource, setTitle, unmount]` ৰিটাৰ্ন কৰে; কন্টেইনাৰৰ পৰা স্কান কৰিব লাগিলে প্ৰথমে `spyScan(container)` কল কৰক
- নামযুক্ত এক্সপ'ৰ্ট `tocHydrate(root, scroll_view = window, offset = 110)`-এ স্থিৰভাৱে ৰেণ্ডাৰ কৰা `.Menu.Toc` ন'ডসমূহ গ্ৰহণ কৰি স্ক্ৰ'ল-হাইলাইট লিংক কৰে আৰু আনমাউণ্ট ফাংচন ৰিটাৰ্ন কৰে
