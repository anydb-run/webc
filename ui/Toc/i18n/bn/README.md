# নিবন্ধের বিষয়বস্তু সূচিপত্র নেভিগেশন

`Menu` ও `scrollSpy`-এর সমন্বয়ে তৈরি ডানদিকে ভাসমান সূচিপত্র কম্পোনেন্ট; এটি নিবন্ধের কনটেইনার থেকে `id`-সহ শিরোনামগুলো স্বয়ংক্রিয়ভাবে স্ক্যান, স্ক্রল-সমন্বয়িত হাইলাইটিং এবং SSG-এর স্থির সূচিপত্র সরাসরি হাইড্রেশন সাপোর্ট করে।

## ব্যবহারের উদাহরণ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-এ স্বয়ংক্রিয় স্ক্যানিং ও রেন্ডারিং
const [setSource, setTitle, unmount] = Toc(aside, 'মুখ্যসূচি', spyScan(article_el))

// SSG-এ স্থির হাইড্রেশন
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## প্যারামিটার ও এক্সপোর্ট

- ডিফল্টভাবে এক্সপোর্ট করা হয় `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` সর্বদা `[[id, label, level, el?], ...]` অ্যারে, `spyScan`-এর আউটপুটের সঙ্গে একই; ফেরত দেয় `[setSource, setTitle, unmount]`; কনটেইনার থেকে স্ক্যান করার প্রয়োজন হলে প্রথমে `spyScan(container)` কল করতে হবে
- নামযুক্ত এক্সপোর্ট `tocHydrate(root, scroll_view = window, offset = 110)`: স্থিরভাবে রেন্ডার করা `.Menu.Toc` নোড নিয়ে স্ক্রল-হাইলাইটিং সংযুক্ত করে; ফিরে পাঠায় আনমাউন্ট ফাংশন
