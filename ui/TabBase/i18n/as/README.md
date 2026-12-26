# অনুকূলনীয় ৰূপৰ টেব নেভিগেচন

[Tab](https://webc.site/zh/ui/Tab) আৰু [TabLine](https://webc.site/zh/ui/TabLine)-এ একেটা নিৰ্বাচিত অৱস্থা আৰু কীব’ৰ্ড অপাৰেচন ব্যৱহাৰ কৰে। কেৱল টেব নেভিগেচন লাগিলে পোনপটীয়াকৈ ব্যৱহাৰ কৰিব পাৰি।

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'দিন'], ['week', 'সপ্তাহ']],
  'day',
  (value, keyboard) => show(value)
)
```

- প্ৰতিটো মৌল ক্ৰমে মান, লেবেল আৰু বৈকল্পিক `render(button, label)`। ৰেণ্ডাৰিং কলবেকে পৰিষ্কাৰকৰণ ফাংচন ঘূৰাই দিব পাৰে।
- বাওঁ-সোঁ দিশৰ কীৰে চক্ৰাকাৰে সলনি কৰে, `Home` আৰু `End`-এ প্ৰথম আৰু শেষটো নিৰ্বাচন কৰে। টেব বুটামে `.TabBtn` ব্যৱহাৰ কৰে, নিৰ্বাচিত হ’লে `.A` যোগ কৰে।
- `setVal(value, false)`-ৰে সলনি কৰিলে চতুৰ্থ পেৰামিটাৰ `onChange(value, keyboard)` ট্ৰিগাৰ নহয়। পঞ্চম পেৰামিটাৰ `onSelect(value, index, previous)` বাহ্যিক দৃশ্য সমন্বয় কৰিবলৈ ব্যৱহাৰ কৰা হয়; আৰম্ভণি আৰু নীৰৱ সলনিৰ সময়তো ই কাৰ্যকৰী হয়। প্ৰথমবাৰ কল কৰাৰ পূৰ্বৰ মৌলৰ ইনডেক্স হ’ল -1।
- `setLabels(labels)`-ৰে স্থানতে লেবেল আপডেট কৰক; আনমাউণ্ট কৰাৰ সময়ত `unmount()` কল কৰক।

## পেৰামিটাৰ আৰু এক্সপ’ৰ্ট

- `TabBase(dom, item_li, active_val, onChange, onSelect)`-এ `{ nav, setVal, setLabels, unmount }` ঘূৰাই দিয়ে। `item_li`-ৰ প্ৰতিটো মৌল হ’ল `[value, label = '', render?]`, আৰু `render(button, label)`-এ পৰিষ্কাৰকৰণ ফাংচন ঘূৰাই দিব পাৰে। `active_val` নথকাৰ ক্ষেত্ৰত প্ৰথম মৌলটো নিৰ্বাচিত হয়।
- `onChange(value, keyboard)` ব্যৱহাৰকাৰীয়ে সলনি কৰাৰ সময়ত ট্ৰিগাৰ হয়, `keyboard`-এ কীব’ৰ্ডৰ জৰিয়তে সলনি কৰা বুজায়। `onSelect(value, index, previous)` আৰম্ভণি, ব্যৱহাৰকাৰীৰ সলনি আৰু নীৰৱ সলনিৰ পিছত ট্ৰিগাৰ হয়; আৰম্ভণিৰ সময়ত পূৰ্বৰ মৌলৰ ইনডেক্স হ’ল -1।
- `setVal(value, notify = true, keyboard = false)`-এ নিৰ্বাচিত মান আপডেট কৰে; `notify` অসত্য হ’লে `onChange` কল কৰা নহয়। `setLabels(label_li)`-এ ইনডেক্স অনুসৰি লেবেলৰ পাঠ আপডেট কৰে; নিদিয়া মৌলবোৰ আগৰ দৰেই ৰাখে।
