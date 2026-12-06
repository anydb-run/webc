# @webc.site/web

ব্ৰাউজাৰৰ নেটিভ DOM-ৰ বাবে অতি সৰল অপাৰেচন প্ৰিমিটিভ লাইব্ৰেৰী, ভাৰ্চুৱেল DOM আৰু ৰানটাইম টেমপ্লেট পাৰ্চিঙৰ কোনো অতিৰিক্ত খৰচ নাই।

সকলো ইণ্টাৰফেচক [Lynx](https://lynxjs.org/) বিল্ড মোডত [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)-এ স্বয়ংক্ৰিয়ভাৱে সমতুল্য [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ন’ড প্ৰিমিটিভলৈ মেপ কৰিব পাৰে।

## ব্যৱহাৰ কৰা

প্ৰদৰ্শনটো [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)ৰ পৰা লোৱা হৈছে:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ক্লিক-কপি ক্ৰিয়াসহ স্থিতি বৰ সংযোগ কৰি আন-মাউণ্ট ফাংকচন ফিৰিয়াই
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## ইন্টাফেচ

### ন'ড সৃষ্টি

নিম্নলিখিত ফাংচনবোৰে সংশ্লিষ্ট টেগ এলিমেণ্ট সৃষ্টি কৰে, আৰু যদি `cls`-টো অশূন্য হয় তেন্তে `className` সেট কৰে:

- `$new(tag, cls)`：যিকোনো টেগ নাম অনুসৰি এলিমেণ্ট সৃষ্টি কৰে
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：প্ৰচলিত সেমেণ্টিক ন’ড সৃষ্টি কৰে
- `$scroll(cls)`：স্ক্ৰ’ল কৰিব পৰা কণ্টেইনাৰ এলিমেণ্ট সৃষ্টি কৰে
- `$root()`：`document.body` ৰিটাৰ্ন কৰে

### ন’ড অপাৰেচন

- `$txt(el, text)`：`textContent` সেট কৰে; `null` বা `undefined` পঠিয়ালে খালী ষ্ট্ৰিং কৰে
- `$cls(el, cls)`：এলিমেণ্টৰ `className` অভিষিক্ত কৰে
- `$attr(el, key, val)`：এট্ৰিবিউটৰ মান লিখে; `val` হৈছে `true` হ’লে খালী এট্ৰিবিউট লিখে, `false`, `null` বা `undefined` হ’লে এট্ৰিবিউটটো আঁতৰায়
- `$style(el, style_obj)`：ইনলাইন ষ্টাইল ষ্ট্ৰিং বা প্ৰত্যক্ষভাৱে ষ্টাইল অবজেক্ট মিলোৱা সমৰ্থন কৰে
- $add(parent, ...child_li)：শেষত উপ-ন’ডসমূহৰ এটা গোট একেলগে যোগ কৰে
- `$ins(parent, child, ref)`：`ref` নোডৰ আগতে চাইল্ড নোড সোমোৱায়（`ref` বাদ দিলে শেষত যোগ কৰে）
- `$rm(parent, child)`：পেৰেণ্ট নোডৰ পৰা নিৰ্দিষ্ট চাইল্ড নোড আঁতৰায়

### ইভেণ্ট লিছনিং

- `$on(el, evt, fn)`：ইভেণ্ট লিছনাৰ বাইণ্ড কৰে আৰু আনবাইণ্ড ফাংশন ঘূৰায়；ক্রছ-প্লেটফৰ্ম ঐক্যবদ্ধতা নিশ্চিত কৰিবলৈ，`tap` ইভেণ্টৰ নাম ব্ৰাউজাৰৰ `click` লৈ স্বয়ংক্ৰিয়ভাৱে মেপ কৰা হয়
- `$esc(fn)`：`document.body`-ত `keyup` ইভেণ্টৰ জৰিয়তে `Escape` কী দবোৱাৰ অপেক্ষা কৰে; বৰ্তমান ফ’কাছ যদি `INPUT` বা `TEXTAREA`-ৰ ভিতৰত থাকে, তেন্তে প্ৰথমে ফ’কাছ হেৰুৱাৰ কাৰ্য সম্পন্ন কৰে, নহ’লে `fn()` ট্ৰিগাৰ কৰি আনবাইণ্ড ফাংচন ঘূৰাই দিয়ে।

### css আৰু cssLoad

`@webc.site/web/css.js`-ৰ পৰা আমদানি কৰা হয়, যাতে স্বতন্ত্ৰ পেকেজিং আৰু অনলাইন URL-ৰ পৰা আমদানি কৰা কম্পোনেণ্টসমূহে স্বয়ংক্ৰিয়ভাৱে মাউণ্ট কৰাৰ সময়ত শৈলীৰ পুনৰাবৃত্তি ৰোধ কৰিব পাৰে:

- `css(txt, root = document)`：টেক্সটৰ বিষয়বস্তু অনুসৰি `root`-ৰ পুনৰাবৃত্তি আঁতৰায়; প্ৰথমে `CSSStyleSheet` আৰু `adoptedStyleSheets`-ৰ জৰিয়তে ইনজেক্ট কৰাৰ চেষ্টা কৰে, সমৰ্থন নকৰিলে `<style>` ন’ডত লিখি ডাউনগ্ৰেড কৰে
- `cssLoad(url, doc = document)`：নিয়মানুসৰে URL পুনৰাবৃত্তি আঁতৰাই, `document.head`-ত `<link rel="stylesheet">` যোগ কৰে

### clipWrite

`@webc.site/web/clip.js`-ৰ পৰা আমদানি কৰি, ব্ৰাউজাৰৰ `navigator.clipboard.writeText(text)` কল কৰি পাঠ্য লিখক।

### scrollBind

`@webc.site/web/scroll.js`-ৰ পৰা আমদানি কৰা হৈছে:

- `scrollBind(root, view, inner, bar, si, is_h = false)`-এ `view` আৰু `inner`-ত হ’ভাৰ-ড্ৰেগ ভাৰ্চুৱেল স্ক্ৰ’লবাৰ `bar` / স্লাইডাৰ `si` বাইণ্ড কৰে; `ResizeObserver` আৰু মাইক্ৰ’টাস্কৰ জৰিয়তে আকাৰ স্বয়ংক্ৰিয়ভাৱে সমন্বয় কৰি `[sync, unmount]` নিয়ন্ত্ৰণ টুপলটো ঘূৰাই দিয়ে।
