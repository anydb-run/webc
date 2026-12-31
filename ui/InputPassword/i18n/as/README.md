# পাসৱৰ্ড দেখুৱাব পৰা ইনপুট বক্স

`webc add InputPassword` চলাওক। কম্পোনেণ্টটোৱে [Input](https://webc.site/zh/ui/Input) ৰ ফ্লোটিং লেবেল আৰু নেটিভ ইনপুট বক্স পুনৰ ব্যৱহাৰ কৰে। সোঁফালৰ চকুৰ আইকনত ক্লিক কৰি প্ৰদৰ্শন-লুকুৱাব সলনি কৰা হয়; ইনপুট মান আৰু কাৰছৰৰ স্থান অক্ষুণ্ণ ৰখা হয়।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('নতুন পাসৱৰ্ড', 'অনুগ্ৰহ কৰি নতুন পাসৱৰ্ড লিখক')
```

- `InputPassword(dom, value?, cls?)` ৰাণিৰ পৰাই পাসৱৰ্ড লুকুৱাই ৰাখে, প্ৰাৰম্ভিক মান খালী। `cls` এ `Sm`, `Err` আদি [Input স্টাইল](https://webc.site/zh/ui/Input) সমৰ্থন কৰে।
- লগইনত ৰাণিৰ পৰাই `current-password` ব্যৱহাৰ কৰা হয়। পঞ্জীয়ন বা পাসৱৰ্ড ৰিছেট কৰাৰ সময়ত `input.autocomplete` ক `new-password` হিচাপে ধৰি ৰাখক।
- `init(label, hint?)` -এ একেবাৰতে লেবেল আৰু ফোকসৰ প্ৰম্পট দুয়োটাই আপডেট কৰে; প্ৰম্পট বাদ দিলে পুৰণি প্ৰম্পটটো আঁতৰাই দিয়া হয়। `$i18n` কলবেকত কল কৰিব পাৰি। চাওঁ বতনৰ স্ক্ৰিন-ৰিডাৰ টেক্সট কম্পোনেণ্টে নিজেই আপডেট কৰে।
- `input.disabled = true` ধৰিলে চাওঁ বতন লুকুৱাই দিয়া হয়। `unmount()` কল কৰিলে পাসৱৰ্ড খালী কৰি, ন'ড আৰু লিছেনাৰ আঁতৰাই দিয়া হয়।
