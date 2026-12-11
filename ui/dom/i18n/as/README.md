# অতি সৰল নেটিভ Web DOM প্ৰিমিটিভ লাইব্ৰেৰী

কোনো তৃতীয়-পক্ষ নিৰ্ভৰতা নথকা ব্ৰাউজাৰ-নেটিভ DOM অপাৰেচন, ইভেণ্ট বাইণ্ডিং আৰু আইডেম্পটেণ্ট ক্লিনআপ টুলছেট; হাতেৰে লিখা বোৰলাৰ কোডৰ স্থান লয় আৰু হেডলেছ DOM টেষ্টিংৰ সৈতে সামঞ্জস্যপূৰ্ণ।

## ব্যৱহাৰৰ উদাহৰণ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'নিশ্চিত')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## এক্সপ’ৰ্ট কৰা ইণ্টাৰফেচসমূহ

- ন’ড সৃষ্টি: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (স্বয়ংক্ৰিয়ভাৱে `type="button"` সেট কৰে), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- ন’ড পঢ়া-লিখা: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ট্ৰী-ভিত্তিক অপাৰেচন: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- ইভেণ্ট আৰু ক্লিনআপ: `$on(el, evt, fn, opt)` (`tap -> click` মেপিং আৰু পেছিভ স্ক্ৰ’ল লিছেনিং সমৰ্থন কৰে), `$hub(target, evt, fn)` (`WeakMap + Set`-ভিত্তিক, লক্ষ্য অনুসৰি ইভেণ্টৰ বাবে এটামাত্ৰ নেটিভ লিছেনাৰ শ্বেয়াৰ কৰে আৰু গণনা শূন্য হ’লে স্বয়ংক্ৰিয়ভাৱে আনবাইণ্ড কৰে), `$esc(fn)`, `un = $un(un_li, onDone)`
