# বহু-উৎস কমান্ড সুইচিং প্যানেল

`Tab`, `Select`, `Code` এবং `store`-কে সমন্বয় করে তৈরি কম্পোজিট কমান্ড প্রদর্শন প্যানেল; ট্যাবের শিরোনামে ড্রপডাউন অপশন অন্তর্ভুক্ত, কমান্ডের আউটপুটের সঙ্গে রিয়েল-টাইম সমন্বয় এবং স্থানীয় পছন্দের স্থায়ী সংরক্ষণ সমর্থন করে।

## ব্যবহারের উদাহরণ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'অনলাইন',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'স্থানীয়',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## প্যারামিটার ও রিটার্ন মান

- `dom`：মাউন্ট করার হোস্ট নোড
- `tab_li`：ট্যাব টুপল তালিকা `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，যার মধ্যে `opt_li` হলো `[[value, label, meta?], ...]` টুপল তালিকা
- `active_val`：ডিফল্টভাবে সক্রিয় ট্যাবের কী-মান
- `store_key`：অপশনাল ট্যাব নির্বাচনের স্থায়ী সংরক্ষণের কী-নাম
- রিটার্ন করে `[setLabels, refresh, unmount]`：ট্যাবের শিরোনাম ডাইনামিকভাবে আপডেট, কমান্ডের বিষয়বস্তু জোরপূর্বক রিফ্রেশ এবং আনমাউন্ট ও পরিষ্কারকরণ ফাংশন
