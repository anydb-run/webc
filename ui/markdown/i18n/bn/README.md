# markdown শূন্য-রেগুলার এক্সপ্রেশন স্টেট মেশিন Markdown পার্সার

নিছক JS স্টেট মেশিনে তৈরি CommonMark / GFM / Frontmatter / Math Markdown পার্সার ও HTML কম্পাইলার; মূল পার্সিং কোডে কোনো রেগুলার এক্সপ্রেশন নেই, অন্তর্নির্মিত সমরূপ HTML সুরক্ষা ফিল্টার ও প্রয়োজনমতো `ui/math` ডাইনামিকভাবে ইম্পোর্ট করে সূত্র রেন্ডার করে।

## ব্যবহার

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` এবং `toHtml(md_text, opt)` একই রেন্ডারিং অপশন শেয়ার করে। প্রতিবার `mdOptions()` কলে একটি স্বতন্ত্র ইনস্ট্যান্স তৈরি হয়।

- `setBreaks`, `setStripH1`, `setHeadingIds` এবং `setExtBlank` যথাক্রমে লাইন ব্রেক, প্রথম স্তরের শিরোনাম সরানো, শিরোনাম আইডি তৈরি এবং বাহ্যিক লিংক নতুন উইন্ডোতে খোলার নিয়ন্ত্রণ করে।
- `setPrefix(href_prefix, src_prefix = '')` একবারে লিংক ও রিসোর্সের প্রিফিক্স সেট করে; রিসোর্স প্রিফিক্স খালি থাকলে লিংক প্রিফিক্সই পুনর্ব্যবহৃত হয়।
- `setHrefResolve(resolve)` কাস্টম লিংক রিজোলভ ফাংশন সেট করে, সিগনেচার `resolve(raw, is_img)`, যেখানে `is_img` ইমেজ ঠিকানা চিহ্নিত করে। অ-খালি স্ট্রিং ফেরালে তা অগ্রাধিকার পেয়ে ব্যবহৃত হয়, খালি মান ফেরালে প্রিফিক্স সংযোগে ফিরে যায়।
- `setMathRender(render)` ফর্মুলা রেন্ডারিং ফাংশন ইনজেক্ট করে, সিগনেচার `render(tex, display)`, `display` সত্য হলে ব্লক-লেভেল ফর্মুলা রেন্ডার হয়। বাদ দিলে ডিফল্ট MathML ফেরত দেয়।
- `setMathFont(url)` অ্যাসিঙ্ক রেন্ডারিংয়ে লোড করার জন্য ফন্ট স্টাইলশিট নির্দিষ্ট করে; খালি স্ট্রিং লোডিং বন্ধ করে দেয়।
- `parse(md_text = '')` ব্লক-লেভেল AST, `meta` এবং `has_math` ফেরত দেয়। `mdBrief(md_text = '')` `[title, body, meta]` ফেরত দেয়। `render(md_text = '', opt?)` এবং `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` ফেরত দেয়।

## বৈশিষ্ট্য

- শূন্য-রেগুলার এক্সপ্রেশনের নিছক ক্যারেক্টার-ভিত্তিক স্টেট মেশিন; ব্রাউজার, Node ও Bun-এর সঙ্গে সামঞ্জস্যপূর্ণ
- ফ্রন্টম্যাটার সমর্থিত (শুধুমাত্র `tag`, `date`, `author`, `publish` চিহ্নিত হয়; সবই অঐচ্চিক; `tag`-এ `#a #b` অথবা লিস্ট ফরম্যাট ব্যবহার করা যায়; `publish: false` চিহ্নিত পেজগুলো ডেভেলপমেন্ট মোডে ড্রাফ্ট হিসেবে প্রিভিউ দেখায়, প্রোডাকশন বিল্ডে বাদ দেওয়া হয়; টাইটেল শুধুমাত্র প্রথম H1 থেকে নেওয়া হয়), GFM টেবিল, টাস্ক চেকবক্স, GitHub Alert ব্লককুওট, হেডিং অ্যাংকর TOC
- অন্তর্নির্মিত সমরূপ স্টেট মেশিন XSS ফিল্টারিং (`javascript:`, `vbscript:`, ছবি নয় এমন `data:`, এবং বিপজ্জনক ট্যাগ/ইভেন্ট আটকায়)
- দাম `$100` ও ইনলাইন সূত্র `$E=mc^2$` / `$$...$$` স্বয়ংক্রিয়ভাবে পৃথক করে; প্রয়োজনমতো `../math/_.js` ডাইনামিকভাবে ইম্পোর্ট করে
