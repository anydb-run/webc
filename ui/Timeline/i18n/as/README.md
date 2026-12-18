# বছৰ-গোটকৃত তাৰিখ-কাৰ্ড সময়ৰেখা নেভিগেচন

ব্লগ আৰ্টিকেলৰ তালিকা আৰু সংস্কৰণ-লগৰ বাবে বছৰ অনুসৰি গোটোৱা তাৰিখৰ কাৰ্ড তালিকা; ডেস্কটপত ষ্টিকিং সাইডবাৰ হিচাপে দেখা যায়, সংকীৰ্ণ স্ক্ৰীনত (`<= 860px`) পৃষ্ঠাৰ প্ৰস্থৰ সাধাৰণ তালিকালৈ ৰূপান্তৰিত হয়, CSR ৰেণ্ডাৰিং আৰু SSG ষ্টেটিক হাইড্ৰেচনক সমৰ্থন কৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ব্লগ',
  [['2026', [['ইঞ্জিন প্ৰকাশ', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ক্ৰমবৰ্ধমান হাইড্ৰেচনৰ সৈতে ষ্টেটিক DOM (টেগ ড্ৰপডাউন ফিল্টাৰ মাউণ্ট কৰা)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## পৰামিতি আৰু এক্সপ'ৰ্ট

- ডিফল্ট এক্সপ'ৰ্ট `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ৰিটাৰ্ন কৰে
- নামযুক্ত এক্সপ'ৰ্ট `timelineHydrate(root)`: SSR-ৰ পৰা পোনপটীয়াকৈ ৰেণ্ডাৰ কৰা `.TagFilter` ড্ৰপডাউনক `ui/TagFilter` হিচাপে হাইড্ৰেট কৰে; কাৰ্ডৰ `data-tag` অনুসৰি নিমিলি কাৰ্ড আৰু খালী বছৰ লুকুৱায়, আনআনমাউণ্ট ফাংচন ৰিটাৰ্ন কৰে
