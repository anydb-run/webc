# markdown শূন্য-রেগুলার এক্সপ্রেশন স্টেট মেশিন Markdown পার্সার

নিছক JS স্টেট মেশিনে তৈরি CommonMark / GFM / Frontmatter / Math Markdown পার্সার ও HTML কম্পাইলার; মূল পার্সিং কোডে কোনো রেগুলার এক্সপ্রেশন নেই, অন্তর্নির্মিত সমরূপ HTML সুরক্ষা ফিল্টার ও প্রয়োজনমতো `ui/math` ডাইনামিকভাবে ইম্পোর্ট করে সূত্র রেন্ডার করে।

## ব্যবহার

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// অ্যাসিঙ্ক্রোনাস রেন্ডারিং: গাণিতিক সূত্র শনাক্ত হলেই ডাইনামিকভাবে ui/math ও WOFF2 ফন্ট লোড করে
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// সিঙ্ক্রোনাস পার্সিং ও রেন্ডারিং
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## বৈশিষ্ট্য

- শূন্য-রেগুলার এক্সপ্রেশনের নিছক ক্যারেক্টার-ভিত্তিক স্টেট মেশিন; ব্রাউজার, Node ও Bun-এর সঙ্গে সামঞ্জস্যপূর্ণ
- Frontmatter, GFM টেবিল, টাস্ক চেকবক্স, GitHub Alert কোট ব্লক ও শিরোনাম অ্যাঙ্করযুক্ত TOC সমর্থন করে
- অন্তর্নির্মিত সমরূপ স্টেট মেশিন XSS ফিল্টারিং (`javascript:`, `vbscript:`, ছবি নয় এমন `data:`, এবং বিপজ্জনক ট্যাগ/ইভেন্ট আটকায়)
- দাম `$100` ও ইনলাইন সূত্র `$E=mc^2$` / `$$...$$` স্বয়ংক্রিয়ভাবে পৃথক করে; প্রয়োজনমতো `../math/_.js` ডাইনামিকভাবে ইম্পোর্ট করে
