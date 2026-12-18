# স্বচ্ছ ভাসমান সিলিং নেভিগেশন বার

স্বচ্ছ, ফ্রেমবিহীন দ্বিপার্শ্বীয় স্লট নেভিগেশন বার, যা `Lg` লেআউট টোকেন `--w-max` ও `--pad-x` শেয়ার করে নিচের কনটেন্টের সঙ্গে বাম-ডানভাবে অ্যালাইন করে; স্ক্রল কনটেইনারের সঙ্গে নিচে স্ক্রল করলে স্বয়ংক্রিয়ভাবে সংকুচিত হয় ও উপরে স্ক্রল করলে ভেসে ওঠে, এবং `rx.hook(true)`-ভিত্তিক `[onNav, navEmit]` এক্সপোর্ট করে, যাতে পুরো পেজ `--nav-top`-সহ বাহ্যিক স্টেটের সঙ্গে সমন্বয় করতে পারে।

## ব্যবহারের উদাহরণ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## প্যারামিটার ও এক্সপোর্ট

- ডিফল্ট এক্সপোর্ট `Nav(dom, scroll_view, onState)`: বাম ও ডান স্লট মাউন্ট করে এবং স্ক্রল অনুযায়ী দৃশ্যমান-অদৃশ্য হওয়ার লিসেনার যোগ করে, রিটার্ন করে `[left, right, unmount]`
- নামযুক্ত এক্সপোর্ট `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: বিদ্যমান নেভিগেশন নোড বাইন্ড করে এবং দৃশ্যমান-অদৃশ্য স্টেটের নোটিফিকেশন শেয়ার করে
