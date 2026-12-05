# @webc.site/web

ব্রাউজারের নেটিভ DOM-এর মিনিমাল অপারেশন প্রাইমিটিভ লাইব্রেরি, ভার্চুয়াল DOM ও রানটাইম টেমপ্লেট পার্সিং ওভারহেড ছাড়া।

সব ইন্টারফেস [Lynx](https://lynxjs.org/) বিল্ড মোডে [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) দ্বারা সমতুল্য [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) নোড প্রাইমিটিভে স্বয়ংক্রিয়ভাবে ম্যাপ করা যায়।

## ব্যবহার

ডেমোটি [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) থেকে নেওয়া:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ক্লিক-কপি অ্যাকশনসহ স্ট্যাটাস বার মাউন্ট করে আনমাউন্ট ফাংশন রিটার্ন করে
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

## ইন্টারফেস

### নোড তৈরি

নিম্নলিখিত ফাংশনগুলো সংশ্লিষ্ট ট্যাগের এলিমেন্ট তৈরি করে এবং `cls` অশূন্য হলে `className` সেট করে:

- `$new(tag, cls)`: যেকোনো ট্যাগ নাম দিয়ে এলিমেন্ট তৈরি
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: সাধারণ সেনটিক নোড তৈরি
- `$scroll(cls)`: স্ক্রলিং কনটেইনার এলিমেন্ট তৈরি
- `$root()`: `document.body` রিটার্ন করে

### নোড অপারেশন

- `$txt(el, text)`: `textContent` সেট করে; `null` বা `undefined` দিলে খালি স্ট্রিং সেট করে
- `$cls(el, cls)`: এলিমেন্টের `className` ওভাররাইট করে
- `$attr(el, key, val)`: অ্যাট্রিবিউট ভ্যালো লেখে; `val` `true` হলে খালি অ্যাট্রিবিউট লেখে, `false`, `null` বা `undefined` হলে অ্যাট্রিবিউট সরিয়ে দেয়
- `$style(el, style_obj)`: ইনলাইন স্টাইল স্ট্রিং বা সরাসরি স্টাইল অবজেক্ট মার্জ সাপোর্ট করে
- `$add(parent, ...child_li)`: সমাপ্তিতে চাইল্ড নোড বাল্ক হিসেবে যোগ করে
- `$ins(parent, child, ref)`: `ref` নোডের আগে চাইল্ড নোড ইনসার্ট করে (`ref` বাদ দিলে সমাপ্তিতে যোগ হয়)
- `$rm(parent, child)`: প্যারেন্ট নোড থেকে নির্দিষ্ট চাইল্ড নোড সরায়

### ইভেন্ট লিসেনার

- `$on(el, evt, fn)`: ইভেন্ট লিসেনার বাইন্ড করে এবং আনবাউন্ড ফাংশন রিটার্ন করে; ক্রস-প্ল্যাটফর্ম সামঞ্জস্যের জন্য, ইভেন্টের নাম `tap` স্বয়ংক্রিয়ভাবে ব্রাউজারের `click`-এ ম্যাপ হয়
- `$esc(fn)`: `document.body`-এ `keyup`-এর `Escape` কী লিসেন করে; বর্তমান ফোকাস `INPUT` বা `TEXTAREA`-এ থাকলে আগে ব্লার করে, নয়তো `fn()` ট্রিগার করে, এবং আনবাউন্ড ফাংশন রিটার্ন করে

### css ও cssLoad

`@webc.site/web/css.js` থেকে ইমপোর্ট করা হয়, স্বাধীন বান্ডিং ও অনলাইন URL ইমপোর্ট কম্পোনেন্টের জন্য স্বয়ংক্রিয়ভাবে ডুপ্লিকেট-মুক্ত স্টাইল মাউন্ট করার প্রদান করে:

- `css(txt, root = document)`: টেক্সট কন্টেন্ট অনুযায়ী `root`-এ ডুপ্লিকেশন রিমুভ করে, প্রাধান্য দেওয়া হয় `CSSStyleSheet` ও `adoptedStyleSheets` দিয়ে ইনজেকশন; সাপোর্ট না থাকলে `<style>` নোডে লিখে দেয়
- `cssLoad(url, doc = document)`: নরমালাইজড URL অনুযায়ী ডুপ্লিকেশন রিমুভ করে, `document.head`-এ `<link rel="stylesheet">` যোগ করে

### clipWrite

`@webc.site/web/clip.js` থেকে ইমপোর্ট করা হয়, ব্রাউজারের `navigator.clipboard.writeText(text)` কল করে টেক্সট লেখে।

### scrollBind

`@webc.site/web/scroll.js` থেকে ইমপোর্ট করা হয়:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` ও `inner`-এ হোভার-ড্র্যাগ ভার্চুয়াল স্ক্রলবার `bar` / থামবেল `si` বাইন্ড করে, `ResizeObserver` ও মাইক্রোটাস্ক দিয়ে সাইজ স্বয়ংক্রিয়ভাবে সিঙ্ক করে, `[sync, unmount]` কন্ট্রোল ট্যুপল রিটার্ন করে।
