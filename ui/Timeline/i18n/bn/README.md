# বছর-ভিত্তিক তারিখ-কার্ড টাইমলাইন নেভিগেশন

ব্লগ নিবন্ধের তালিকা ও ভার্সন লগের জন্য স্টিকি বছরভিত্তিক টাইমলাইন নেভিগেশন, ডেস্কটপে বিনা বহিঃশ্যাডো তরল-গ্লাস কার্ড ও `3px double` নির্বাচন-ফ্রেমে প্রদর্শিত হয়, মোবাইলে (`<= 860px`) স্বয়ংক্রিয়ভাবে অনুভূমিক স্টিকি স্লাইড-রেলে সংকুচিত হয়ে `Side` পূর্ণ আর্কাইভ ড্রয়ারের সঙ্গে সংযুক্ত হয়, CSR রেন্ডারিং ও SSG স্ট্যাটিক হাইড্রেশন—উভয়ই সমর্থিত।

## ব্যবহারের উদাহরণ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ব্লগ',
  [['2026', [['ইঞ্জিন রিলিজ', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// প্রগ্রেসিভ হাইড্রেশনের স্ট্যাটিক DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## প্যারামিটার ও এক্সপোর্ট

- ডিফল্ট এক্সপোর্ট `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` ফেরত দেয়
- নামযুক্ত এক্সপোর্ট `timelineHydrate(root, pop_dom, onPick)`：মোবাইলে কেন্দ্রীভূত হাইলাইটেড কার্ড তৈরি করে এবং ট্রিগার বোতামের সঙ্গে আর্কাইভ ড্রয়ার সংযুক্ত করে; আনমাউন্ট ফাংশন ফেরত দেয়
