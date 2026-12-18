# RPC-ত লগইনৰ প্ৰয়োজন পৰিলে স্বয়ংক্ৰিয়ভাৱে লগইন খণ্ড খোলে

`webc add Auth.hix` চলোৱাকৈ [Auth](https://webc.site/zh/ui/Auth) আৰু RPC এডাপ্টাৰ স্তাপন কৰক। গোটেই ষ্টাইটত [api ৰ init(url)](https://webc.site/zh/ui/api) ইতিমধ্যে কল কৰা হৈছে বুলি ধৰিলে, কেৱল একাউন্ট প্ৰাচলন উদ্বুদ্ধ কৰি লগইন পদ্ধতি বাছনি কৰিলেই হ'ব, পুনৰ প'পআপ বাইন্ড কৰাৰ প্ৰয়োজন নাই।

## পৃথক ইণ্টিগ্ৰেশ্যন

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## একাউন্ট ইণ্টাৰফেশ্বনৰ ৰিটাৰ্ন ভেল্যু

এডাপ্টাৰে প্ৰত্যক্ষভাৱে [Auth ৰ একাউন্ট ইণ্টাৰফেশ্বন](https://webc.site/zh/ui/Auth) ব্যৱহাৰ কৰে। জেনেৰেটেড RPC ইণ্টিগ্ৰেট কৰিলে, তলত প্ৰতিটো ফাংকচন সফল হোৱাৰ পিছতৰ ফলাফল দিয়া হ'ল।

- `accountLi()` ৰ পৰা `[uid, name, state, method, account?, avatar?]` ৰে গঠিত এটা এৰেয়া ৰিটাৰ্ন হয়, খালি তালিকাত `[]` ৰিটাৰ্ন হয়। তৃতীয় পক্ষৰ একাউন্টৰ `method` হৈছে প্লেটফৰ্ম ID, প্লেটফৰ্মৰ নাম ফ্ৰণ্টএণ্ডে অনুবাদ কৰে। পছন্দৰ `avatar` হৈছে এৱাটাৰ ঠিকনা।
- `loginEmail(email, password)` আৰু `switchAccount(uid)` ৰ পৰা `[uid, name]` ৰিটাৰ্ন হয়। ফ'নে পাছৱৰ্ড, এছএমছ আৰু তৃতীয় পক্ষৰ লগইনতো এই ফৰ্মাট ব্যৱহাৰ কৰা হয়।
- `signout(uid)`, `signoutAll()` আৰু `forget(uid)` ৰ পৰা `ACCEPTED` (1) ৰিটাৰ্ন হয়। কাৰ্য প্ৰত্যাখ্যা কৰিলে `REJECTED` (0) ৰিটাৰ্ন হয়, লগইন কৰোঁতে একাউন্ট পঞ্জীয়ন নহয় বুলি `NOT_REGISTERED` (-1) ৰিটাৰ্ন হয়। অনুৰোধত ত্ৰুটি হ'লে পোনপটীয়াকৈ ৰে'থ কৰা হয়।

## লগইন প'পআপ আৰু মূল অনুৰোধ

- `authHix()` ৰে `authDialog` ক RPC-ৰ সৈতে বাইন্ড কৰে। কুছমাছাইজড প'পআপ ব্যৱহাৰ কৰিলে `init(dialog)` কল কৰক, দুয়ো পদ্ধতিলে আনবাওন্ড ফাংকচন ৰিটাৰ্ন কৰে।
- `dialog()` ৰ পৰা `[result, close]` ৰিটাৰ্ন হয়। লগইন সফল হ'লে `await result` ৰ পৰা `[uid, name]` পোৱা যায়, বন্ধ কৰিলে `false` পোৱা যায়। `close()` কেৱল ইন্টারফেছ বন্ধ কৰে, পূৰ্বে জমা হোৱা লগইন চলাই থাকে।
- `NeedSignin` পালে, সমান্তৰাল অনুৰোধে এটা প'পআপ শেয়াৰ কৰে। প্ৰতিটো অনুৰোধ ইয়াৰ আগৰ অৱস্থাত বিফল হয়, লগইন সফল হোৱাৰ পিছত বিজনেছ লজিকে পুনৰ্চেষ্টাৰ সিদ্ধান্ত লয়। একাউন্ট প্ৰাচলন উদ্বুদ্ধ নকৰিলে প'পআপ নাহয়।
- স্থান সলনি কৰোঁতে `offDialog()` কল কৰি প'পআপ বন্ধ কৰি বাইন্ডিং আনবাওন্ড কৰক, তাৰ পিছত `offEmail()`, `offAccounts()` আৰু `offRpc()` কল কৰি বাকী কনফিগুৰেশ্যন মুক্ত কৰক।
