# পাসওয়ার্ড দেখা যায় এমন ইনপুট বক্স

`webc add InputPassword` চালান। কম্পোনেন্টটি [Input](https://webc.site/zh/ui/Input)-এর ভাসমান লেবেল ও নেটিভ ইনপুট বক্স পুনঃব্যবহার করে। ডানদিকের চোখ আইকনে ক্লিক করলে পাসওয়ার্ড দেখানো বা লুকানো যায়; ইনপুটের মান ও কার্সরের অবস্থান অপরিবর্তিত থাকে।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('নতুন পাসওয়ার্ড', 'দয়া করে নতুন পাসওয়ার্ড লিখুন')
```

- `InputPassword(dom, value?, cls?)` ডিফল্টভাবে পাসওয়ার্ড লুকিয়ে রাখে এবং প্রাথমিক মান খালি থাকে। `cls`-এর জন্য `Sm`, `Err`-সহ [Input-এর স্টাইল](https://webc.site/zh/ui/Input) সমর্থিত।
- লগইনে ডিফল্টভাবে `current-password` ব্যবহৃত হয়। নিবন্ধন বা পাসওয়ার্ড রিসেটের সময় `input.autocomplete` কে `new-password`-এ সেট করুন।
- `init(label, hint?)` একবারেই লেবেল ও ফোকাস-সহায়ক টেক্সট আপডেট করে; সহায়ক টেক্সট উপেক্ষা করলে পুরোনো সহায়ক টেক্সট মুছে যায়। এটি `$i18n` কলব্যাকের মধ্যেও ডাকা যায়। দেখার বোতামের স্ক্রিন-রিডার টেক্সট কম্পোনেন্টটি নিজেই আপডেট করে।
- `input.disabled = true` সেট করলে দেখার বোতামটি লুকিয়ে যায়। `unmount()` ডাকলে পাসওয়ার্ড পরিষ্কার হয় এবং নোড ও লিসেনারগুলো অপসারণ করা হয়।
