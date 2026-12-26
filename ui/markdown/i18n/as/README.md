# markdown শূন্য-ৰেগুলাৰ এক্সপ্ৰেছন ষ্টেট মেচিন Markdown পাৰ্সাৰ

শুদ্ধ JS ষ্টেট মেচিনেৰে বাস্তৱায়িত CommonMark / GFM / Frontmatter / Math Markdown পাৰ্সিং আৰু HTML কম্পাইলাৰ, মূল পাৰ্সিং ক’ডত একো ৰেগুলাৰ এক্সপ্ৰেছন নাই। সমন্বিত HTML সুৰক্ষা ফিল্টাৰ সংযোজিত আছে আৰু প্ৰয়োজন অনুসৰি `ui/math` ডাইনামিকভাৱে ইম্প’ৰ্ট কৰি সূত্ৰ ৰেণ্ডাৰ কৰা হয়।

## ব্যৱহাৰ

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` আৰু `toHtml(md_text, opt)`-এ একে ৰেণ্ডাৰিং অপচন ব্যৱহাৰ কৰে। প্ৰতিবাৰ `mdOptions()` কল কৰিলে এটা স্বতন্ত্ৰ ইনষ্টেন্স সৃষ্টি হয়।

- `setBreaks`、`setStripH1`、`setHeadingIds`、`setExtBlank`-এ ক্ৰমে লাইন ব্ৰেক, প্ৰথম স্তৰৰ শিৰোনাম আঁতৰোৱা, শিৰোনামৰ ID সৃষ্টি কৰা আৰু বাহ্যিক লিংক নতুন ৱিণ্ড'ত খোলা নিয়ন্ত্ৰণ কৰে।
- `setPrefix(href_prefix, src_prefix = '')`-এ একেবাৰে লিংক আৰু ৰিছ'ৰ্চৰ প্ৰিফিক্স সেট কৰে; ৰিছ'ৰ্চ প্ৰিফিক্স খালী হ'লে লিংক প্ৰিফিক্সেই পুনৰ ব্যৱহাৰ কৰা হয়।
- `setHrefResolve(resolve)`-এ কাষ্টম লিংক পাৰ্সিং ফাংচন সেট কৰে, যাৰ ছিগনেচাৰ হৈছে `resolve(raw, is_img)`; `is_img`-এ ছবিৰ ঠিকনা পৃথক কৰে। খালী নহোৱা ষ্ট্ৰিং ঘূৰাই দিলে সেয়া অগ্ৰাধিকাৰ পায়, আৰু খালী মান ঘূৰাই দিলে প্ৰিফিক্সৰ সৈতে যুক্ত কৰা পদ্ধতিলৈ ঘূৰি যায়।
- `setMathRender(render)`-এ সূত্ৰ ৰেণ্ডাৰিং ফাংচন ইনজেক্ট কৰে, যাৰ ছিগনেচাৰ হৈছে `render(tex, display)`; `display` সত্য হ'লে ব্লক-লেভেল সূত্ৰ ৰেণ্ডাৰ কৰা হয়। বাদ দিলে ডিফল্ট MathML ঘূৰাই দিয়ে।
- `setMathFont(url)`-এ এছিংক্ৰনাছ ৰেণ্ডাৰিংৰ সময়ত লোড কৰিবলগীয়া ফণ্ট ষ্টাইলশ্বিট নিৰ্দিষ্ট কৰে; খালী ষ্ট্ৰিং দিলে লোড কৰা বন্ধ হয়।
- `parse(md_text = '')`-এ ব্লক-লেভেল AST, `meta` আৰু `has_math` ঘূৰাই দিয়ে। `mdBrief(md_text = '')`-এ `[title, body, meta]` ঘূৰাই দিয়ে। `render(md_text = '', opt?)` আৰু `toHtml(md_text = '', opt?)`-এ `{ html, title, desc, toc_li, meta, has_math }` ঘূৰাই দিয়ে।

## বৈশিষ্ট্যসমূহ

- শূন্য-ৰেগুলাৰ এক্সপ্ৰেছনৰ শুদ্ধ কেৰেক্টাৰ-ভিত্তিক ষ্টেট মেচিন; ব্ৰাউজাৰ, Node আৰু Bun—সকলোৰে সৈতে সামঞ্জস্যপূৰ্ণ
- Frontmatter (মাত্ৰ `tag`、`date`、`author`、`publish` চিনাক্ত কৰা হয়, সকলোকে বাদ দিব পাৰি; `tag`-ত `#a #b` বা তালিকা-সংকেত ব্যৱহাৰ কৰিব পাৰি; `publish: false` বুলি চিহ্নিত পৃষ্ঠাসমূহ বিকাশ মোডত প্ৰৰ্ণা হিচাপে পৰিকল্পনা কৰা হয়, প্ৰকাশৰ সময়ত পাম কৰা হয়; শিৰোনামত প্ৰথম H1-ই মাত্ৰ গ্ৰহণ কৰা হয়), GFM তাল, কামৰ চেকবক্স, GitHub Alert সূতৰণ ব্লক, শিৰোনাম এংকৰ TOC সমৰ্থন কৰা হয়
- সমন্বিত ষ্টেট মেচিন XSS ফিল্টাৰ সংযোজিত (`javascript:`, `vbscript:`, ছবি নহোৱা `data:`, আৰু বিপজ্জনক টেগ/ইভেণ্টসমূহ বাধা দিয়ে)
- দাম `$100` আৰু ইনলাইন সূত্ৰ `$E=mc^2$` / `$$...$$` স্বয়ংক্ৰিয়ভাৱে পৃথক কৰে; প্ৰয়োজন অনুসৰি `../math/_.js` ডাইনামিকভাৱে ইম্প’ৰ্ট কৰে
