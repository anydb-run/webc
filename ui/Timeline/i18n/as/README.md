# বছৰ-গোটকৃত তাৰিখ-কাৰ্ড সময়ৰেখা নেভিগেচন

ব্লগ-প্ৰবন্ধ তালিকা আৰু সংস্কৰণ-লগৰ বাবে পিন-চকী বছৰ-সময়ৰেখা নেভিগেচন, ডেস্কটপত বাহ্যিক ছাঁবিহীন লিকুইড-গ্লাছ কাৰ্ড আৰু `3px double` নিৰ্বাচিত-ফ্ৰেমৰে প্ৰদৰ্শিত, মোবাইলত (`<= 860px`) স্বয়ংক্ৰিয়ভাৱে অনুভূমিক পিন-স্লাইড ৰে'ললৈ সঙ্কুচিত হৈ `Side` সম্পূৰ্ণ আৰ্কাইভ ড্ৰয়াৰৰ সৈতে যুক্ত, CSR ৰেণ্ডাৰিং আৰু SSG ষ্টেটিক হাইড্ৰেচন সমৰ্থিত।

## ব্যৱহাৰৰ উদাহৰণ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ব্লগ',
  [['2026', [['ইঞ্জিন প্ৰকাশ', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ক্ৰমবৰ্ধিত হাইড্ৰেচন ষ্টেটিক DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## পৰামিতি আৰু এক্সপ'ৰ্ট

- ডিফল্ট এক্সপ'ৰ্ট `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` মুঠা দিয়ে
- নামযুক্ত এক্সপ'ৰ্ট `timelineHydrate(root, pop_dom, onPick)`: মোবাইলত কেন্দ্ৰীভূত হাইলাইট-কাৰ্ড সজায় আৰু ট্ৰিগাৰ বুটামত আৰ্কাইভ ড্ৰয়াৰ সংযুক্ত কৰে, আনমাউন্ট ফাংচন মুঠা দিয়ে
