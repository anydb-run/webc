# সারল্যমূলক নেটিভ Web DOM প্রিমিটিভ লাইব্রেরি

কোনো তৃতীয় পক্ষের নির্ভরতা ছাড়াই ব্রাউজার-নেটিভ DOM অপারেশন, ইভেন্ট বাইন্ডিং ও আইডিওটেপট ক্লিনআপের টুলসেট; হাতে লেখা বোস্টপ্লেট কোডের বিকল্প এবং হেডলেস DOM টেস্টের সাথে সামঞ্জস্যপূর্ণ।

## ব্যবহারের উদাহরণ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'নিশ্চিত করুন')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## এক্সপোর্ট ইন্টারফেস

- নোড তৈরি: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (স্বয়ংক্রিয়ভাবে `type="button"` সেট করে), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- নোড পড়া-লেখা: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ট্রি অপারেশন: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- ইভেন্ট ও ক্লিনআপ: `$on(el, evt, fn, opt)` (`tap -> click` ম্যাপিং ও প্যাসিভ স্ক্রল লিসেনিং সমর্থন করে), `$hub(target, evt, fn)` (`WeakMap + Set`-ভিত্তিক, প্রতিটি টার্গেট-ইভেন্টে একটি নেটিভ লিসেনার শেয়ার করে এবং কাউন্ট শূন্য হলে স্বয়ংক্রিয়ভাবে আনবাইন্ড করে), `$esc(fn)`, `un = $un(un_li, onDone)`
