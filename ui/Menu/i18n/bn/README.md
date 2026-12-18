# সিলিং-মাউন্টেড ম্যাট সাইডবার নেভিগেশন মেনু

সিলবিহীন তরল-গ্লাস সিলিং-সাইড নেভিগেশন প্যানেল (বাইরের ছায়াবিহীন), `var(--nav-top, 68px)`-এর মাধ্যমে শীর্ষ নেভিগেশন বারের সঙ্গে মসৃণভাবে সংযুক্ত হয়ে সংকুচিত/প্রকাশিত হয়, অবস্থান নির্ধারণ করে এবং দৃশ্যমান অঞ্চলের উচ্চতা সীমাবদ্ধ করে; এতে অন্তর্নির্মিত শিরোনাম বিভাজক রেখা, একাধিক স্তরের ইনডেন্টেশন (`.L3`) এবং বর্তমান অবস্থায় বাম দিকের নীল নির্দেশক রেখা রয়েছে, সঙ্গে CSR ডাইনামিক রেন্ডারিং ও SSG প্রগ্রেসিভ হাইড্রেশন সমর্থিত।

## ব্যবহারের উদাহরণ

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'নথি',
  [
    ['দ্রুত শুরু', '#start', true],
    ['নির্দেশিকা গঠন', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// প্রোগ্রেসিভ হাইড্রেশনে স্থির DOM রেন্ডারিং
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## প্যারামিটার ও এক্সপোর্ট

- ডিফল্ট এক্সপোর্ট `Menu(dom, title, item_li, onPick)`: আইটেম `[label, href, active, level]`, ফেরত দেয় `{ setItems, setActive, setTitle, unmount }`
- নামযুক্ত এক্সপোর্ট `menuHydrate(root, onPick)`: পূর্ব-রেন্ডার করা `.Menu` নোড সরাসরি নিয়ন্ত্রণ করে, ফেরত দেয় `[setActive, unmount]`
