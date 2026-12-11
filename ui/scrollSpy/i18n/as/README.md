# স্ক্ৰ'ল এংকাৰ হাইলাইট ট্ৰেকিং

এটা হালকা পোৰা JS স্ক্ৰ'ল লিছেনাৰে ৰিয়েল-টাইমত ভিউপ'ৰ্ট বা স্ক্ৰ'ল কণ্টেইনাৰৰ ভিতৰত বৰ্তমান পঢ়ি থকা শিৰোনামৰ ইনডেক্স গণনা কৰে, সাইডবাৰৰ সূচীটো স্বয়ংক্ৰিয়ভাৱে হাইলাইট কৰে; লগতে শিৰোনাম স্বয়ংক্ৰিয় স্ক্যান কৰাৰ সঁজুলি `spyScan`-ও প্ৰদান কৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## পেৰামিটাৰ আৰু এক্সপ'ৰ্ট

- ডিফ'ল্ট এক্সপ'ৰ্ট `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `scroll_view`-ৰ স্ক্ৰ'ল ইভেণ্ট লিছেন কৰে; হিট হোৱা এলিমেণ্টৰ ইনডেক্স সলনি হ'লে `onActive(idx, el)` কলবেক কৰে, আৰু ক্লিনআপ ফাংচন `unmount()` ঘূৰাই দিয়ে
- নামযুক্ত এক্সপ'ৰ্ট `spyScan(container, sel = 'h2[id], h3[id]')`: কণ্টেইনাৰৰ ভিতৰত `id` থকা শিৰোনাম এলিমেণ্টসমূহ স্ক্যান কৰে, `[[id, text, level, el], ...]` ঘূৰাই দিয়ে
