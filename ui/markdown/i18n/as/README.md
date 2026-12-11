# markdown শূন্য-ৰেগুলাৰ এক্সপ্ৰেছন ষ্টেট মেচিন Markdown পাৰ্সাৰ

শুদ্ধ JS ষ্টেট মেচিনেৰে বাস্তৱায়িত CommonMark / GFM / Frontmatter / Math Markdown পাৰ্সিং আৰু HTML কম্পাইলাৰ, মূল পাৰ্সিং ক’ডত একো ৰেগুলাৰ এক্সপ্ৰেছন নাই। সমন্বিত HTML সুৰক্ষা ফিল্টাৰ সংযোজিত আছে আৰু প্ৰয়োজন অনুসৰি `ui/math` ডাইনামিকভাৱে ইম্প’ৰ্ট কৰি সূত্ৰ ৰেণ্ডাৰ কৰা হয়।

## ব্যৱহাৰ

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// এছিংক্ৰোনাছ ৰেণ্ডাৰিং: গাণিতিক সূত্ৰ পোৱা গ’লেহে ui/math আৰু WOFF2 ফণ্ট ডাইনামিকভাৱে লোড কৰা হয়
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// ছিংক্ৰোনাছ পাৰ্সিং আৰু ৰেণ্ডাৰিং
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## বৈশিষ্ট্যসমূহ

- শূন্য-ৰেগুলাৰ এক্সপ্ৰেছনৰ শুদ্ধ কেৰেক্টাৰ-ভিত্তিক ষ্টেট মেচিন; ব্ৰাউজাৰ, Node আৰু Bun—সকলোৰে সৈতে সামঞ্জস্যপূৰ্ণ
- Frontmatter, GFM টেবুল, টাস্ক চেকবক্স, GitHub Alert ক’ট ব্লক, শিৰোনাম এংকৰ TOC সমৰ্থন কৰে
- সমন্বিত ষ্টেট মেচিন XSS ফিল্টাৰ সংযোজিত (`javascript:`, `vbscript:`, ছবি নহোৱা `data:`, আৰু বিপজ্জনক টেগ/ইভেণ্টসমূহ বাধা দিয়ে)
- দাম `$100` আৰু ইনলাইন সূত্ৰ `$E=mc^2$` / `$$...$$` স্বয়ংক্ৰিয়ভাৱে পৃথক কৰে; প্ৰয়োজন অনুসৰি `../math/_.js` ডাইনামিকভাৱে ইম্প’ৰ্ট কৰে
