# লগইন, পঞ্জীয়ন আৰু বহু-একাউণ্ট সলনি কৰা

`webc add Auth` চলাওক। অন্তৰ্নিহিত ছেটিংছ পৃষ্ঠা লাগিলে `webc add UserConf`-ও চলাওক। প্ৰথমে একাউণ্ট ব্যৱস্থাপনা ইণ্টাৰফেচটো বেণ্ড কৰক, তাৰ পিছত কোনবোৰ লগইন পদ্ধতি খোলা ৰাখিব সেয়া বাছনি কৰক। ইমেইল, মোবাইল পাসৱৰ্ড, SMS আৰু তৃতীয়-পক্ষৰ অনুমোদন—সকলো স্বতন্ত্ৰভাৱে সক্ৰিয় কৰিব পাৰি।

একাউণ্টৰ অৱস্থা স্বতন্ত্ৰভাৱে চাবস্ক্ৰাইব কৰিব পাৰি। লগইন বক্সটো খোলা হ’লে বা ইম্বেডেড ভিউ মাউণ্ট কৰা হ’লেহে ফৰ্ম আৰু একাউণ্ট তালিকা লোড কৰা হয়; অপেক্ষাৰ সময়ত `Load` দেখুওৱা হয়। পপ-আপ বন্ধ কৰাৰ পিছত পলমকৈ অহা মডিউলবোৰ মাউণ্ট নহয়।

## একাউণ্ট ব্যৱস্থাপনা আৰম্ভ কৰা

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`-ৰ প্ৰথম পাঁচটা পেৰামিটাৰ এপ্লিকেচনে প্ৰদান কৰা ফাংচন। উদাহৰণত `initSettings` হৈছে [UserConf](https://webc.site/zh/ui/UserConf)-ৰ `init`। ষষ্ঠ পেৰামিটাৰটো ছেটিংছ পৃষ্ঠা মাউণ্ট কৰাৰ ফাংচন; ইয়াক বাদ দিলে ছেটিংছৰ প্ৰৱেশপথটো লুকুৱাই থোৱা হয়। সপ্তম পেৰামিটাৰটো ব্যৱহাৰকাৰী চুক্তিৰ Markdown ঠিকনা। কেৱল চুক্তিৰ ক্ষেত্ৰত ষষ্ঠ পেৰামিটাৰত `undefined` পঠিয়ালেই হ’ব।

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## একাউণ্ট ছেটিংছ

বৰ্তমানৰ একাউণ্ট আৰু ইতিমধ্যে লগইন কৰা অন্যান্য একাউণ্ট—দুয়োটাৰে অপাৰেচন মেনুত「ছেটিংছ」দেখুওৱা যায়। ক্লিক কৰিলে একে পপ-আপ স্তৰত বাছনি কৰা একাউণ্টৰ তথ্য খোলা হয় আৰু বৰ্তমানৰ লগইন পৰিচয় অক্ষুণ্ণ থাকে। ওপৰৰ বাওঁফালে তালিকালৈ উভতিব পাৰি; তলৰ বন্ধ কৰা বুটামে পপ-আপটো শেষ কৰে। লগআউট কৰা একাউণ্টত ছেটিংছৰ প্ৰৱেশপথ নাথাকে।

`settings(dom, uid, refresh, onBack)`-এ ব্যৱহাৰকাৰী ID অনুসৰি মাউণ্ট কৰি আনআনমাউণ্ট ফাংচন ঘূৰাই দিয়ে। কাষ্টম ছেটিংছ পৃষ্ঠাই `onBack()` কল কৰিলে একাউণ্ট তালিকালৈ উভতি যায়। তথ্য সফলতাৰে সঞ্চয় হোৱাৰ পিছত `refresh()` কল কৰি একাউণ্ট তালিকা আপডেট কৰক। [UserConf](https://webc.site/zh/ui/UserConf) ব্যৱহাৰ কৰি ক্ৰমানুসৰি অৱতাৰ, ব্যৱহাৰকাৰী নাম, একাধিক ইমেইল, একাধিক মোবাইল নম্বৰ, পাসৱৰ্ড আৰু কাষ্টম ফিল্ড যোগ কৰিব পাৰি। প্ৰদৰ্শনত পৰীক্ষা কোড `123456` আৰু মূল পাসৱৰ্ড `demo` ব্যৱহাৰ কৰা হৈছে। পৰিৱৰ্তনবোৰ কেৱল বৰ্তমানৰ পৃষ্ঠাতে ৰৈ যায়।

## লগইন সফল হ’লে কি ঘূৰি পোৱা যায়

ইমেইল পাসৱৰ্ড, মোবাইল পাসৱৰ্ড, SMS পৰীক্ষা কোড আৰু তৃতীয়-পক্ষৰ লগইন সফল হ’লে সকলো ক্ষেত্ৰতে `[uid, name]` ঘূৰি পোৱা যায়। পঞ্জীয়ন কৰি লগইন কৰা বা একাউণ্ট সলনি কৰিলেও এই দুটা মানেই ঘূৰি পোৱা যায়। `uid` হৈছে ছাৰ্ভাৰে বণ্টন কৰা ধনাত্মক পূৰ্ণসংখ্যা ব্যৱহাৰকাৰী ID, আৰু `name` হৈছে উপনামৰ ষ্ট্ৰিং। ইণ্টাৰফেচত উপনাম দেখুওৱা হয়, কিন্তু একাউণ্ট অপাৰেচনত সদায় `uid` ব্যৱহাৰ কৰা হয়।

- `loginEmail(email, password)` সফল হ’লে `[1, 'Mira']` ঘূৰাই দিয়ে।
- `loginPhone(phone, password)` আৰু `loginSms(phone, code)`-এ একেটা একাউণ্টত লগইন কৰিলে দুয়োটাই `[4, 'Noah']` ঘূৰাই দিয়ে।
- `authorize(type_id, uid)`-এ WeChat-ৰ জৰিয়তে সফলভাৱে অনুমোদন কৰিলে, উদাহৰণস্বৰূপে `[1042, '林夏']` ঘূৰাই দিয়ে।

ওপৰৰবোৰ প্ৰদৰ্শনমূলক ডেটা। সকলো বেকএণ্ড কলবেক পোনপটীয়াকৈ ফলাফল ঘূৰাই দিব পাৰে, অথবা সেই ফলাফল পাৰ্স কৰা Promise-ও ঘূৰাই দিব পাৰে। লগইন সফল হ’লে ছাৰ্ভাৰে ইতিমধ্যে ছেশ্যন স্থাপন কৰি থোৱা উচিত; পৰৱৰ্তী `accountLi()` কুৱেৰীয়ে একে `uid` আৰু `name` পঢ়িব পাৰিব, আৰু সেই ৰে’ৰ অৱস্থা `CURRENT` হ’ব।

## একাউণ্ট তালিকাই কি ঘূৰাই দিয়ে

`accountLi()`-এ একাউণ্ট ৰে’ৰ এৰে ঘূৰাই দিয়ে; প্ৰতিটো ৰে’ৰ ফৰ্মেট হৈছে `[uid, name, state, method, account?, avatar?]`। কোনো ৰেকৰ্ড নাথাকিলে `[]` ঘূৰাই দিয়ে। কুৱেৰী বিফল হ’লে এৰৰ পাঠায়, আৰু ইণ্টাৰফেচে পুনৰ চেষ্টাৰ সুবিধা দিয়ে।

```js
const rows = [
  [1042, 'লিন ছিয়া', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` আৰু `name` লগইন ফলাফলৰ সৈতে একে। প্ৰতিজন ব্যৱহাৰকাৰীৰ বাবে এটা ৰে’ থাকে। একে মোবাইল নম্বৰ পাসৱৰ্ডৰ পৰা SMS লগইনলৈ সলনি কৰিলে পুৰণি ৰে’ৰ `method` আপডেট কৰা হয়।
- `state`-এ একাউণ্টৰ অৱস্থা সূচায়। `CURRENT`（2）বৰ্তমানৰ একাউণ্ট, `SIGNIN`（1）ইতিমধ্যে লগইন কৰা অন্যান্য একাউণ্ট, আৰু `EXITED`（0）লগআউট কৰা একাউণ্ট। সৰ্বাধিক এটা ৰে’হে বৰ্তমানৰ একাউণ্ট হ’ব পাৰে।
- `method` হৈছে লগইন পদ্ধতিৰ সংখ্যাগত নম্বৰ। ইমেইল হৈছে `EMAIL`（1）, মোবাইল পাসৱৰ্ড হৈছে `PHONE`（5）, আৰু SMS হৈছে `SMS`（4）। তৃতীয়-পক্ষৰ লগইনত পোনপটীয়াকৈ `setProvider`-ত থকা প্লেটফৰ্ম ID লিখক।
- `account` হৈছে ইমেইল বা মোবাইল নম্বৰৰ ষ্ট্ৰিং; ইয়াক তালিকাত দেখুওৱা আৰু পুনৰ লগইন কৰাৰ সময়ত পূৰণ কৰাৰ বাবে ব্যৱহাৰ কৰা হয়। মোবাইল নম্বৰত কান্ট্ৰী কোড আৰু আগৰ শূন্যবোৰ ৰাখা হয়। একাউণ্ট আৰু উপনাম একে হ’লে কেৱল এবাৰহে দেখুওৱা হয়।
- `avatar` হৈছে অপচনীয় [অৱতাৰ](https://webc.site/zh/ui/Avatar) ছবিৰ ঠিকনা। তৃতীয়-পক্ষৰ একাউণ্টত অৱতাৰ থাকিলে পঞ্চম কলামত খালী ষ্ট্ৰিং ৰাখিব; অৱতাৰ নাথাকিলে চতুৰ্থ কলামতেই শেষ কৰিব পাৰি। ঠিকনা নপঠোৱা বা লোড বিফল হ’লে অৱতাৰ, উপনামৰ প্ৰথম অক্ষৰ বা প্লেছহোল্ডাৰ ছবি দেখুওৱা নহয়। অৱতাৰ ৰে’ৰ শেষত থাকে, আৰু লগআউট কৰা একাউণ্টৰ অৱতাৰ ধূসৰ ৰঙত দেখুওৱা হয়।

উদাহৰণস্বৰূপে `[1042, 'লিন ছিয়া', CURRENT, 15]`-ত `1042`-এ ব্যৱহাৰকাৰীক আৰু `15`-এ WeChat-ক সূচায়। বেকএণ্ডে কেৱল প্লেটফৰ্ম ID ঘূৰাই দিয়ে, তালিকা আৰু লগইন বুটামে `setProvider`-ৰ প্লেটফৰ্ম নাম একেলগে ব্যৱহাৰ কৰে, চীনা ভাষাত「ৱিচেট」আৰু ইংৰাজীত「WeChat」দেখুৱায়। ইণ্টাৰফেচে ব্যৱহাৰকাৰী ID বা প্লেটফৰ্ম ID নেদেখুৱায়।

## সলনি, লগআউট আৰু আঁতৰোৱা

- `switchAccount(uid)`-এ ইতিমধ্যে লগইন কৰা একাউণ্টলৈ সলনি কৰে অথবা বৰ্তমানৰ একাউণ্টত প্ৰৱেশ কৰায়; সফল হ’লে `[uid, name]` ঘূৰাই দিয়ে।
- `signout(uid)`-এ এটা একাউণ্টৰ পৰা লগআউট কৰে; সফল হ’লে `ACCEPTED` ঘূৰাই দিয়ে, ৰে’টো ৰাখি অৱস্থা `EXITED`-লৈ সলনি কৰে।
- `signoutAll()`-এ স্থানীয় যন্ত্ৰৰ সকলো একাউণ্টৰ পৰা লগআউট কৰে; সফল হ’লে `ACCEPTED` ঘূৰাই দিয়ে আৰু সকলো ৰেকৰ্ড ৰাখি
- `forget(uid)`-এ স্থানীয় তালিকাৰ পৰা লগআউট কৰা একাউণ্টৰ দৃশ্যমান ৰেকৰ্ড ছাৰ্ভাৰৰ পৰা আঁতৰায়; সফল হ’লে `ACCEPTED` ঘূৰাই দিয়ে। ব্যৱহাৰকাৰীয়ে পুনৰ লগইন কৰিব পাৰে।

`ACCEPTED`-ৰ মান হৈছে `1`। ওপৰৰ অপাৰেচনবোৰ প্ৰত্যাখ্যাত হ’লে `REJECTED`（0）ঘূৰাই দিয়ে; অনুৰোধত ব্যতিক্ৰম ঘটিলে এৰৰ পঠিয়ায়। অপাৰেচন চলি থকা সময়ত বুটামৰ ঠাইতে [Load](https://webc.site/zh/ui/Load) এনিমেচন দেখুৱায়। সফল হ’লে তালিকা পুনৰ কুৱেৰী কৰা হয়; বিফল হ’লে পুনৰ চেষ্টা কৰিব পাৰি।

পপ-আপ বন্ধ কৰিলে কেৱল ইণ্টাৰফেচৰ অপেক্ষা শেষ হয়। ইতিমধ্যে পঠোৱা লগইন, পঞ্জীয়ন, পাসৱৰ্ড পুনৰুদ্ধাৰ, সলনি, লগআউট আৰু আঁতৰোৱা অপাৰেচনবোৰ চলি থাকে। ছেশ্যন পৰিৱৰ্তন সফল হোৱাৰ পিছত Auth-এ এতিয়াও চাবস্ক্ৰাইব কৰি থকা একাউণ্ট তালিকা ৰিফ্ৰেছ কৰে আৰু অন্য টেবলবোৰক জাননী দিয়ে। কেৱল পৰীক্ষা কোড পঠিয়াবলৈ ব্যৱহৃত `send` কলবেকেহে `AbortSignal` গ্ৰহণ কৰে।

## প্ৰয়োজন অনুসৰি লগইন পদ্ধতি সক্ৰিয় কৰা

প্ৰতিটো চেনেলৰ বাবে এবাৰহে কনফিগাৰ কৰা হয়। লগইন পৰীক্ষা বিফল হ'লে `REJECTED`（0） ঘূৰাই দিয়া হয়, একাউণ্ট ৰেজিষ্টাৰ নকৰা হ'লে `NOT_REGISTERED`（-1） ঘূৰাই দিয়া হয়, আৰু অনুৰোধত ত্ৰুটি হ'লে এৰৰ প্ৰকাশ কৰা হয়। সকলো কনষ্টেণ্ট `./ui/Auth/_.js`-ৰ পৰা ইম্প'ৰ্ট কৰা হয়।

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` ইমেইল-পাছৱৰ্ড লগইন সক্ৰিয় কৰে।
- `setSms(loginSms, loginPhone, send, reset?, signup?)` ছএমএছ আৰু মোবাইল-পাছৱৰ্ড লগইন একেলগে কনফিগাৰ কৰে।
- কেৱল মোবাইল-পাছৱৰ্ড ব্যৱহাৰ কৰিবলৈ `setSms(undefined, loginPhone)` কল কৰিব পাৰি। কেৱল ছএমএছ ব্যৱহাৰ কৰিবলৈ `setSms(loginSms, undefined, sendSms)` কল কৰিব পাৰি। লগইন পৃষ্ঠাত [TabLine](https://webc.site/zh/ui/TabLine) চেনেল সলনি কৰিবলৈ ব্যৱহাৰ কৰা হয়। দুয়োটা মোবাইল লগইন পদ্ধতি সক্ৰিয় হ'লে「মোবাইল লগইন」ৰ কাষৰ [DropChoice](https://webc.site/zh/ui/DropChoice) ৰ জৰিয়তে সলনি কৰা হয়। শিৰোনাম অৱিকৃত ৰখা হয়, তীৰে বৰ্তমান পদ্ধতি সূচায়। মোবাইল নম্বৰ ৰাখি পাছৱৰ্ড আৰু প্ৰমাণীকৰণ ক'ড মচি দিয়া হয়।
- পুনৰ কনফিগাৰ কৰিলে সম্পূৰ্ণ চেনেলটো প্ৰতিস্থাপিত হয়। `offEmail()`, `offSms()` অথবা `offProvider()` কল কৰি ক্ৰমে সম্পূৰ্ণ কলবেক চেট অৱনঞ্চিত কৰিব পাৰি।

## মোবাইলৰ ৰিজন ক'ড

মোবাইল-পাছৱৰ্ড লগইন, ছএমএছ লগইন, ৰেজিষ্ট্ৰেচন আৰু পাছৱৰ্ড ৰিজেট—চাৰিওটা [InputPhone](https://webc.site/zh/ui/InputPhone) একেটা ব্যৱহাৰ কৰে। ৰিজন ক'ড, অঞ্চলৰ নাম অথবা দুটা অংকৰ অঞ্চল ক'ড লিখি ফিল্টাৰ কৰিব পাৰি, মোবাইল নম্বৰৰ ক্ষেত্ৰত সম্পূৰ্ণ নম্বৰ পেষ্ট কৰিব পাৰি। লগইন পদ্ধতি বা ইণ্টাৰফেচৰ ভাষা সলনি কৰিলেও ইতিমধ্যে ভৰোৱা নম্বৰ আৰু ৰিজন ক'ড অৱিকৃত ৰখা হয়।

Auth-এ `setName('auth')` কল কৰি শেহতীয়াকৈ ভৰোৱা মোবাইল নম্বৰ, ৰিজন ক'ড আৰু অঞ্চলটো স্থানীয় `localStorage`-ৰ `webc:phone:auth`-ত সংৰক্ষণ কৰে। একে-অৰিজিনৰ টেববোৰৰ মাজত সমন্বয় কৰা হয়, কিন্তু পাছৱৰ্ড আৰু প্ৰমাণীকৰণ ক'ড সংৰক্ষণ নকৰে। নিৰ্দিষ্ট একাউণ্টত পুনৰ লগইন কৰাৰ সময়ত সেই একাউণ্টৰ তথ্য অগ্ৰাধিকাৰেৰে পুনৰ ভৰোৱা হয়। কোনো ৰেকৰ্ড নথকা হ'লে বৰ্তমান ইণ্টাৰফেচৰ ভাষা অনুসৰি ডিফ'ল্ট ৰিজন ক'ড অনুমান কৰা হয়। মোবাইল নম্বৰ মচি দিলেও ৰিজন ক'ড ৰাখা হয়। একেটা ডিভাইচ ব্যৱহাৰ কৰা আন ব্যক্তিৰ বাবেও সংৰক্ষিত নম্বৰবোৰ দৃশ্যমান।

সকলো মোবাইল কলবেকে চিনহ চিহ্ন আৰু ৰিজন ক'ডসহ ষ্ট্ৰিং গ্ৰহণ কৰে। উদাহৰণস্বৰূপে, +86 বাছি `13800000000` ভৰোৱা হ'লে পঠিয়াওঁতে `sendSms(SMS, '+8613800000000', signal)` আৰু প্ৰমাণীকৰণ কৰোঁতে `loginSms('+8613800000000', '123456')` কল কৰা হয়। একাউণ্ট তালিকাতো এই একেই ফৰ্মেটেৰে নম্বৰ পুনৰ ভৰোৱা হয়। ৰিজন ক'ড সলনি কৰাৰ পিছত প্ৰমাণীকৰণ ক'ড মচি দিয়া হয়; পুৰণি নম্বৰলৈ ঘূৰিলে আগৰ পুনঃপঠিয়া কাউণ্টডাউন অব্যাহত ৰাখিব পাৰি।

## ৰেজিষ্ট্ৰেচন আৰু পাছৱৰ্ড ৰিজেট

ইমেইল আৰু মোবাইলে তলত দিয়া কলবেক ফৰ্মেট একেটা ব্যৱহাৰ কৰে। `account` হৈছে বৰ্তমান চেনেলৰ ইমেইল বা মোবাইল নম্বৰ, `code` হৈছে আগৰ শূন্যবোৰ ৰখা প্ৰমাণীকৰণ ক'ডৰ ষ্ট্ৰিং। প্ৰমাণীকৰণ বিফল হ'লে `REJECTED` ঘূৰাই দিয়া হয়, অনুৰোধত ত্ৰুটি হ'লে এৰৰ প্ৰকাশ কৰা হয়।

- `send(kind, account, signal)` সফল হ'লে পৰৱৰ্তীবাৰ পঠিয়াব পৰা সময়লৈকে থকা ছেকেণ্ডৰ সংখ্যা ঘূৰাই দিয়ে। ডেম'ত ডিফ'ল্টভাৱে `60` ঘূৰাই দিয়া হয়; প্ৰকৃত ইণ্টেগ্ৰেচনত ছাৰ্ভাৰে ঘূৰাই দিয়া ছেকেণ্ডৰ সংখ্যাই মান্য। `kind` হৈছে ছএমএছ লগইন `SMS`（4）、ৰেজিষ্ট্ৰেচন `SIGNUP`（2） অথবা পাছৱৰ্ড ৰিজেট `RESET`（3）。[InputCode](https://webc.site/zh/ui/InputCode)-এ উদ্দেশ্য, চেনেল আৰু একাউণ্ট অনুসৰি পৃথকে পৃথকে সময় গণনা কৰে; পঠিয়াই থকা সময় আৰু কাউণ্টডাউন চলি থকাৰ সময়ত পঠিয়াৰ বুটামটো নিষ্ক্ৰিয় ৰখা হয়।
- `reset(account, newPassword, code)` সফল হ'লে `ACCEPTED` ঘূৰাই দিয়ে। এই চেনেলৰ বাবে প্ৰমাণীকৰণ ক'ড পঠিয়াই আৰু পাছৱৰ্ড লগইন—দুয়োটা একেলগে কনফিগাৰ কৰিব লাগে। সফল হোৱাৰ পিছত সংশ্লিষ্ট চেনেলৰ পাছৱৰ্ড লগইন পৃষ্ঠালৈ ঘূৰি যোৱা হয়।
- `signup(account, name, password, code)`-এ ৰেজিষ্টাৰ কৰি লগইনো কৰে; সফল হ'লে `[uid, name]` ঘূৰাই দিয়ে। এই চেনেলৰ বাবে প্ৰমাণীকৰণ ক'ড পঠিয়াইও কনফিগাৰ কৰিব লাগে। লগইনত `NOT_REGISTERED` ঘূৰি আহিলে ৰেজিষ্ট্ৰেচন প্ৰক্ৰিয়াত প্ৰৱেশ কৰিব পাৰি। কেৱল ৰেজিষ্ট্ৰেচন সক্ৰিয় কৰা হ'লে `setEmail(loginEmail, send, undefined, signup)` কল কৰিব পাৰি।
- ৰেজিষ্ট্ৰেচন বা পাছৱৰ্ড ৰিজেটত ক্লিক কৰিলে বৰ্তমান কাৰ্যৰ বাবে উপলব্ধ চেনেল অনুসৰি প্ৰৱেশপথ নিৰ্ধাৰণ কৰা হয়। দুয়োটা সমৰ্থিত হ'লে প্ৰথমে মোবাইল নম্বৰ বা ইমেইল বাছি ল'ব লাগে; এটাহে থাকিলে পোনপটীয়াকৈ তথ্য ভৰোৱা হয়, উপলব্ধ চেনেল নথকা হ'লে প্ৰৱেশপথটো লুকুৱাই দিয়া হয়। বাছনি পৃষ্ঠালৈ ঘূৰি অহাৰ পিছত ইমেইল আৰু মোবাইল নম্বৰ পৃথকে পৃথকে সংৰক্ষণ কৰা থাকে। পাছৱৰ্ড ক্ষেত্ৰত [InputPassword](https://webc.site/zh/ui/InputPassword) পুনৰ ব্যৱহাৰ কৰা হয়।
- `agreementUrl` প্ৰদান কৰা হ'লে ৰেজিষ্ট্ৰেচন বুটামৰ তলত《ব্যৱহাৰকাৰী চুক্তি》প্ৰদৰ্শিত হয়। ক্লিক কৰাৰ পিছত [BoxMd](https://webc.site/zh/ui/BoxMd) ৰ জৰিয়তে নথিখন খোলা হয়, ঠিকনাত থকা `$LANG` বৰ্তমান ভাষাৰে প্ৰতিস্থাপিত হয়। চুক্তিখন বন্ধ কৰাৰ পিছত মূল ফৰ্ম আৰু প্ৰমাণীকৰণ ক'ডৰ কাউণ্টডাউন অৱিকৃত ৰখা হয়। ঠিকনাটো বাদ দিলে সম্পূৰ্ণ শাৰীটো লুকুৱাই দিয়া হয়।

## তৃতীয়-পক্ষ লগইন

`setProvider(authorize, provider_li)`-এ তালিকাৰ ক্ৰম অনুসৰি প্লেটফৰ্মবোৰ প্ৰদৰ্শন কৰে। অনুমোদন কলবেকটো হৈছে `authorize(type_id, uid)`।

- প্লেটফৰ্ম বুটামত ক্লিক কৰাৰ সময়ত `uid` হৈছে `0`। লগআউট কৰা একাউণ্টৰ পৰা পুনৰ অনুমোদন দিয়াৰ সময়ত সেই শাৰীৰ সাংখ্যিক ব্যৱহাৰকাৰী ID পাঠোৱা হয়, যাতে একে প্লেটফৰ্মৰ একাধিক একাউণ্ট পৃথক কৰিব পাৰি।
- অনুমোদন সফল হ'লে `[uid, name]` ঘূৰাই দিয়া হয়। উদাহৰণস্বৰূপে,「লিন শিয়া」নামৰ ব্যৱহাৰকাৰীয়ে WeChat ৰ জৰিয়তে লগইন কৰাৰ পিছত মূল শাৰীত「লিন শিয়া」আৰু তলৰ শাৰীত「WeChat」প্ৰদৰ্শিত হয়।
- ব্যৱহাৰকাৰীয়ে অনুমোদন বাতিল কৰিলে পোনপটীয়াকৈ `return` কৰা হয় অথবা `null` ঘূৰাই দিয়া হয়। পপ-আপে মূল পৃষ্ঠা, ইতিমধ্যে ভৰোৱা তথ্য আৰু মূল সূচনা অৱিকৃত ৰাখে, ফলত পুনৰ চেষ্টা কৰিব পাৰি। স্পষ্টভাৱে `NOT_REGISTERED` ঘূৰাই দিলেহে কনফিগাৰেচন অনুসৰি ৰেজিষ্ট্ৰেচন প্ৰক্ৰিয়াত প্ৰৱেশ কৰা হয়।
- প্লেটফৰ্মৰ টাইপ ID-টো ছাৰ্ভাৰৰ একাউণ্ট ৰেকৰ্ডত থকা `method`-ৰ সৈতে একে হ'ব লাগে; ই পৰস্পৰৰ সৈতে পুনৰাবৃত্তি নকৰা আৰু `1`-ৰ পৰা `5`-ৰ বাহিৰৰ ধনাত্মক পূৰ্ণসংখ্যা হ'ব লাগে।

```js
const offProvider = setProvider(authorize, [
  ['কম্পানী একাউণ্ট', 'CompanyLogin', 21],
  ['অংশীদাৰ', 'PartnerLogin', 22]
])
```

প্ৰতিটো শাৰীত `[প্ৰদৰ্শনৰ নাম, CSS ক্লাছ নাম, টাইপ ID]` থাকে। আইকনবোৰৰ বাবে SVG বেকগ্ৰাউণ্ড ইমেজ ব্যৱহাৰ কৰা হয়। একে ক্লাছ নামটো [DropBar](https://webc.site/zh/ui/DropBar)-ৰ শাৰীৰ ভিতৰৰ বুটাম আৰু [DropGrid](https://webc.site/zh/ui/DropGrid)-ৰ পপ-আপ পেনেল—দুয়োটাতে প্ৰয়োগ কৰা হয়।

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js`-ত্‌ৱে নৱটা প্ল্যাটফৰ্মৰ উদাহৰণ তালিকা প্ৰদান কৰা হয় আৰু সংশ্লিষ্ট ষ্টাইল আমদানি কৰা হয়। প্ৰকৃতি অনুসৰি বাছনি, সজ্জা আৰু প্ৰকাৰ ID স্তূতৰ কৰা যায়। সম্পূৰ্ণ নিজে নিৰ্ধাৰণ কৰিবলৈ কেৱল `setProvider` আমদানি কৰি নিজৰ ষ্টাইল দিলেই যথেষ্ট।

## ছেছন আৰু সমন্বয়

- `onAuth(renderUser, showError?)` প্ৰথম subscription-ত অকাউণ্ট সন্ধান কৰে, তাৰ পাছত বৰ্তমান ব্যৱহাৰকাৰী ID আৰু তালিকা `renderUser(uid, rows)`-ত পাঠায়। বৰ্তমান অকাউণ্ট নাথাকিলে ID `0`। সন্ধান বিফল হ'লে কেৱল `showError(error)` কল কৰা হয়। দুটা callback-ই return value দিব নোৱাৰে।
- `setBroadcast('app:auth')` same-origin tab-বোৰৰ সমন্বয় স্ফুট কৰে। channel-ত কেৱল refresh notification পাঠায়, প্ৰতিটো page-য়ে নিজে অকাউণ্ট সন্ধান কৰে। app-এ আন ঠাইত session স্তূতৰ কৰাৰ পিছত `await authRefresh()` কল কৰা হয়। ই এইবাৰৰ refresh সম্পূৰ্ণ হোৱাৰ পৰ্যন্ত অপেক্ষা কৰে, তালিকা `onAuth`-ৰে প্ৰদান কৰা হয়।
- `init`, `onAuth` আৰু প্ৰতিটো `setXxx` স্বাধীন cleanup function ঘূৰায়। page-ৰ পৰা ওলাই যোৱাৰ সময়ত `offWatch()` কল কৰি subscription বাতিল কৰা হয়। app সলনি কৰাৰ সময়ত `offAccounts()`, `offEmail()` ইত্যাদি কল কৰি configuration free কৰা হয়।
- isolate login instance প্ৰয়োজন হ'লে named export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` ব্যৱহাৰ কৰা হয়। `methods(channel)` সেই channel-ৰ callback array ঘূৰায়, `providerLi()` `[authorization function, platform list]` ঘূৰায়, `renderAvatar`-ই অকাউণ্টৰ avatar render কৰে, `phone_name` mobile number draft-ৰ নাম। isolate instance-ৰ `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` ঘূৰায়, module-ৰ default export `setEmail`, `setSms`, `setProvider`-ৰে app-level instance shared কৰে।

## popup আৰু embed

`authOpen(dom?)` [Box](https://webc.site/zh/ui/Box)-ৰে bind, default-ত page-ৰ root node-ত mount কৰা হয়। login বা switch সফল হ'লে `[uid, name]` ঘূৰায়, close, cancel বা আৰু initialize নোহোৱালৈ `false` ঘূৰায়। close কৰাৰ পিছত focus পুনৰুদ্ধাৰ। page unload-ত popup নিজে close কৰিব লাগে, `const [result, close] = authDialog(dom)` কল কৰি `await result` ৰে একে result পাওঁ।

embed-ত default export `Auth` ব্যৱহাৰ কৰা হয়। `const unmount = Auth(dom, onDone)` কল কৰি mount কৰা হয়, সফল হ'লে optional callback `onDone([uid, name])` execute। page-ৰ পৰা ওলাই যোৱাৰ সময়ত `unmount()` কল কৰা হয়।

## login প্ৰয়োজন হ'লে অতএব popup

`webc add api` run কৰি app-ৰ entry-ত [init(url)](https://webc.site/zh/ui/api) execute কৰা হয়। default config [Auth.hix](https://webc.site/zh/ui/Auth.hix)-ৰে `NeedSignin` handle কৰে। concurrent request-বোৰে এটা popup shared কৰে, প্ৰতিটো request-ই পৰিহাৰ error ৰাখে। login-ৰ পিছত business-য়ে নিৰ্ণয় কৰে retry কৰিব নে নহয়। isolate login box মাথৰ ব্যৱহাৰ কৰিলে RPC config প্ৰয়োজন নহয়।

generated login RPC-ক account API-ত bind কৰোঁতে original return value ৰাখিব লাগে। login API-ত guest-ক call কৰিব দিব লাগে।

```js
setEmail(loginRpc)
```

## demo account আৰু password

demo-ত real service-ৰ সৈতে সংযোগ নাই, real password ভৰ্তি কৰিব নে। "ডেম' ৰিছেট" চিনাই initial account পুনৰুদ্ধাৰ কৰা হয়।

- Mira · `mira@example.com` · password `demo` · বৰ্তমান account
- Kai · `kai@example.com` · password `demo` · login কৰি থকা, চিনিলেই switch
- Alex · `demo@example.com` · password `demo` · logout কৰি থকা, চিনিলে পুনৰ login
- email login page-ত `new@example.com` আৰু যিকোনো demo password ভৰ্তি কৰি submit কৰাৰ পিছত "email-ৰে register" বাছি লোৱা, email already fill কৰি থকা, nickname আৰু password নিজে নিৰ্ধাৰণ কৰা। mobile login-ত +86 বাছি `13800000000` ভৰ্তি কৰা, password `demo`, SMS login-লৈও switch কৰিব পাৰি। register, password reset আৰু SMS login-ৰ demo verification code `123456`। send কৰোঁত Load animation মাথৰ দেখুওৱা হয়, send কৰোঁত আৰু 60 second resend countdown-ত send button disable। send সফল হোৱাৰ পিছত button-ত "verification code পঠোৱা হ'ল" আৰু rest second দেখুওৱা হয়, input box-ত বৰ্তমান fill কৰি থাকিব পাৰি।
- third-party account login-ত Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab আৰু Facebook উপলব্ধ। dropdown arrow চিনি অধিক login method অনুভৱ কৰা। WeChat demo user "Lin Xia"। language সলনি কৰিলে কেৱল platform-ৰ display name সলনি হয়। সকলো authorization local simulation।

## বহু-টেব সমন্বয়

একে browser-ত দুটো demo page খুলি, পৃথককৈ account list খোলা। প্ৰথম page-ত Kai-লৈ switch কৰিলে দ্বিতীয় page-ৰ বৰ্তমান account sync কৰি top-ত ৰখা হয়। আকৌ logout বা account remove কৰি দেখা। বৰ্তমান fill কৰোঁতা login, register form-ত input সংৰক্ষিত।

demo-ত same-origin local storage-ৰে backend simulation কৰা হয়, account list-ত কেৱল numeric ID, login status আৰু login method shared কৰা হয়। mobile number-ক আলাদা ঠাইত `webc:phone:auth-demo` ব্যৱহাৰ কৰা হয়, "ডেম' ৰিছেট" চিনিলে clear কৰা যায়। nickname আৰু password current page-ৰ memory-ত মাথৰ ৰখা হয়, আন page-ত self-created account "demo user" বুলি দেখুওৱা হয়। real integration-ত `setBroadcast`-ৰে broadcast channel config কৰা হয়।

## login আৰু account management

- বৰ্তমান account সদায় প্ৰথম ঠাইত। account row বা right arrow চিনিলে সেই account-ত ওপোৰা। logout কৰা account চিনিলে পুনৰ login কৰিব পাৰি।
- desktop-ত hover বা keyboard focus-ত account row-ত avatar-ৰ ঠাইত action button দেখুওৱা হয়। touch device-ত action button সদায় দেখা যায়। account-ৰ right-ৰ dropdown triangle চিনি "logout" বাছি সেই account-ৰ পৰা logout কৰিব পাৰি। trash চিনিলে logout কৰা account-ৰ display record remove কৰিব পাৰি।
- list-ৰ ওলত right-ৰ "সকলো logout" বুকি এই device-ত সকলো account-ৰ পৰা logout কৰে, record ৰাখি। সকলো logout কৰাৰ পিছত "account যোগ কৰা" মাথৰ দেখা যায়।
- account বেছি হ'লে list-এ viewport height-ৰ 40% মাথৰ অধিকাৰ কৰে, scroll wheel, touch বা scrollbar drag-ৰে browse কৰিব পাৰি।
- বাওঁপৰফালৰ "account যোগ কৰা" চিনিলে login form-ত ওপোৰা, ওপৰ বাওঁপৰফালৰ back arrow চিনিলে account list-লৈ উভতি আহে। register বা reset-ত দুটা method থাকিলে form-ৰ back arrow-ই প্ৰথমে select page-লৈ আহে, তাৰ পিছত original login method-লৈ। SMS login-ৰ পৰা register-লৈ গৈ উভতি অহিলে mobile number ৰখা হয়, verification code clear কৰা হয়।
- third-party login button-বোৰ available width অনুসৰি এটা সতৰত ৰখা হয়। space কম হ'লে "অধিক login method" চিনিলে icon panel expand কৰে, arrow key-ৰে platform বাছি enter চপি login কৰা হয়।
- ইমেইল লগইন আৰু ফ'ন লগইনৰ মাজত সুইচ কৰিব পাৰি। সুইচ কৰাৰ সময়ত ইমেইল আৰু ফ'ন নম্বৰ ৰখা হয়, আৰু পছৱদ আৰু ভেৰিফিকেচন ক'ড মুছি দিয়া হয়। পছৱদ ৰিছেট সফল হ'লে প্ৰযুজ্য চ্যানেলৰ পছৱদ লগইনলৈ পুনৰ ঘূৰি আহে।
