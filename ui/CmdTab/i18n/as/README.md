# বহু-উৎস কমাণ্ড সুইচিং পেনেল

সংযোজিত `Tab`, `Select`, `Code` আৰু `store`-ৰ সংমিশ্ৰ কমাণ্ড প্ৰদৰ্শন পেনেল; টেবৰ শিৰোনামৰ ভিতৰত ড্ৰপ-ডাউন বিকল্প সন্নিৱেশ, কমাণ্ডৰ আউটপুটৰ সৈতে ৰিয়েল-টাইম সমন্বয় আৰু স্থানীয় পছন্দৰ স্থায়ীকৰণ সমৰ্থন কৰে।

## ব্যৱহাৰৰ উদাহৰণ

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

## পেৰামিটাৰ আৰু ৰিটাৰ্ন মান

- `dom`：সংযুক্ত কৰিবলগীয়া হোষ্ট ন'ড
- `tab_li` : ট্যাব টুপ্ল লিষ্টা `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, য'ত `opt_li` হ'ল `[[value, label, meta?], ...]` টুপ্ল লিষ্টা
- `active_val`：ডিফ'ল্টভাৱে সক্ৰিয় টেবৰ কী-মান
- `store_key`：অপচনেল টেব-নিৰ্বাচনৰ স্থায়ীকৰণ কী-নাম
- ৰিটাৰ্ন কৰে `[setLabels, refresh, unmount]`：টেবৰ শিৰোনাম গতিশীলভাৱে আপডেট কৰা, কমাণ্ডৰ বিষয়বস্তু জোৰকৰি ৰিফ্ৰেছ কৰা আৰু আনমাউণ্ট কৰি পৰিষ্কাৰ কৰা ফাংচনসমূহ
