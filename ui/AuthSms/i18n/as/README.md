# মোবাইল আৰু এসএমএছ লগইন প্লাগইন

[Auth](../Auth/)-ৰ বাবে স্বতন্ত্ৰ মোবাইল চেনেল প্লাগইন, প্ৰয়োজন অনুসৰি এসএমএছ লগইন, মোবাইল পাসৱৰ্ড লগইন, ভেৰিফিকেচন কোড পঠিয়ান, পাসৱৰ্ড ৰিছেট আৰু ৰেজিষ্ট্ৰেচন কলবেক ইনজেক্ট কৰে।

## ব্যৱহাৰ

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- পেৰামিটাৰসমূহ স্থান অনুসৰি পাৰ কৰা হয়: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`।
- মোবাইল পাসৱৰ্ড লগইন আৰু এসএমএছ লগইন একেলগে সক্ৰিয় কৰিলে, ওপৰৰ টেবসমূহে প্ৰয়োজন অনুসৰি [DropChoice](../DropChoice/) ডাইনামিকভাৱে লোড কৰি উপ-পদ্ধতি সলনিৰ সুবিধা প্ৰদান কৰে।
- কেৱল এটা পদ্ধতি সক্ৰিয় কৰিলে `DropChoice` লোড কৰা নহয়।
- [InputPhone](../InputPhone/) মোবাইল ফৰ্ম খোলাৰ সময়তহে ডাইনামিক `import`-ৰ জৰিয়তে প্ৰয়োজন অনুসৰি লোড হয়।
