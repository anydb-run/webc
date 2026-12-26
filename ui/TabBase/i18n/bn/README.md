# বাইরের চেহারা নিজে ঠিক করা যায় এমন ট্যাব নেভিগেশন

[Tab](https://webc.site/zh/ui/Tab) এবং [TabLine](https://webc.site/zh/ui/TabLine) একই নির্বাচিত অবস্থা ও কিবোর্ড কন্ট্রোল শেয়ার করে। শুধু ট্যাব নেভিগেশন লাগলে সরাসরি ব্যবহার করা যায়।

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'দিন'], ['week', 'সপ্তাহ']],
  'day',
  (value, keyboard) => show(value)
)
```

- প্রতিটি আইটেমে যথাক্রমে মান, লেবেল এবং বিকল্প `render(button, label)` আছে। রেন্ডারিং কলব্যাক ক্লিনআপ ফাংশন ফেরত দিতে পারে।
- বাম-ডান অ্যারো কী দিয়ে লুপে সুইচ করা যায়, `Home` এবং `End` দিয়ে প্রথম ও শেষটি নির্বাচন করা যায়। ট্যাব বোতামে `.TabBtn` ব্যবহার করা হয়, নির্বাচিত হলে `.A` যোগ করা হয়।
- `setVal(value, false)` দিয়ে সুইচ করলে চতুর্থ প্যারামিটার `onChange(value, keyboard)` ট্রিগার হয় না। পঞ্চম প্যারামিটার `onSelect(value, index, previous)` বাহ্যিক ভিউ সিঙ্ক করতে ব্যবহৃত হয়; ইনিশিয়ালাইজেশন ও নীরব সুইচের সময়ও এটি চলে। প্রথম কলে আগের আইটেমের ইনডেক্স হয় -1।
- `setLabels(labels)` দিয়ে ইন-প্লেস লেবেল আপডেট করা যায়; আনমাউন্টের সময় `unmount()` কল করুন।

## প্যারামিটার ও এক্সপোর্ট

- `TabBase(dom, item_li, active_val, onChange, onSelect)` ফেরত দেয় `{ nav, setVal, setLabels, unmount }`। `item_li`-এর প্রতিটি আইটেম হলো `[value, label = '', render?]`; `render(button, label)` ক্লিনআপ ফাংশন ফেরত দিতে পারে। `active_val` না থাকলে প্রথম আইটেম নির্বাচিত হয়।
- `onChange(value, keyboard)` ব্যবহারকারী সুইচ করলে ট্রিগার হয়; `keyboard` নির্দেশ করে কি বোর্ডের মাধ্যমে সুইচ করা হয়েছে কি না। `onSelect(value, index, previous)` ইনিশিয়ালাইজেশন, ব্যবহারকারী সুইচ এবং নীরব সুইচের পর ট্রিগার হয়; ইনিশিয়ালাইজেশনের সময় আগের আইটেমের ইনডেক্স হয় -1।
- `setVal(value, notify = true, keyboard = false)` নির্বাচিত মান আপডেট করে; `notify` false হলে `onChange` কল করা হয় না। `setLabels(label_li)` ইনডেক্স অনুযায়ী লেবেলের টেক্সট আপডেট করে; না দেওয়া আইটেমগুলো আগের মতোই থাকে।
