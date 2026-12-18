# বছর-ভিত্তিক তারিখ-কার্ড টাইমলাইন নেভিগেশন

ব্লগ আর্টিকেলের তালিকা ও ভার্সন লগের জন্য বছরভিত্তিক তারিখের কার্ড তালিকা; ডেস্কটপে স্টিকি সাইডবার হিসেবে ব্যবহৃত হয়, সংকীর্ণ স্ক্রিনে (`<= 860px`) পৃষ্ঠার প্রস্থের সাধারণ তালিকায় রূপান্তরিত হয়। CSR রেন্ডারিং ও SSG স্ট্যাটিক হাইড্রেশন সমর্থিত।

## ব্যবহারের উদাহরণ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ব্লগ',
  [['2026', [['ইঞ্জিন রিলিজ', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// প্রগ্রেসিভ হাইড্রেশনে স্ট্যাটিক DOM (ট্যাগ ড্রপডাউন ফিল্টার মাউন্ট করা)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## প্যারামিটার ও এক্সপোর্ট

- ডিফল্ট এক্সপোর্ট `Timeline(dom, title, group_li, onPick, extraRender)`: ফেরত দেয় `{ setGroups, setActive, setTitle, unmount }`
- নামযুক্ত এক্সপোর্ট `timelineHydrate(root)`: SSR-এ সরাসরি রেন্ডার হওয়া `.TagFilter` ড্রপডাউনকে `ui/TagFilter`-এ হাইড্রেট করে; কার্ডের `data-tag` অনুযায়ী অমিল কার্ড ও খালি বছর লুকিয়ে দেয়, আনমাউন্ট ফাংশন ফেরত দেয়
