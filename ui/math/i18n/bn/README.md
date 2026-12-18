# math হালকা LaTeX থেকে নেটিভ MathML-এ রূপান্তর ও প্রয়োজনমতো ফন্ট লোডিং

শূন্য নির্ভরতা, বিশুদ্ধ JS-এ বাস্তবায়িত LaTeX গাণিতিক সূত্র বিশ্লেষণকর্তা ও নেটিভ MathML কম্পাইলার; অন্তর্নিহিত সেল্ফ-হোস্টেড Latin Modern Math WOFF2 ফন্ট ও প্রয়োজনমতো ইনজেকশন টুলসহ।

## ব্যবহার

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ক্লায়েন্ট-সাইডে প্রয়োজনমতো @font-face ও টাইপোগ্রাফি স্টাইল ইনজেক্ট করে
mathFontEnsure()

// স্ট্যাটিক সাইট জেনারেশন (SSG)-এ শুধুমাত্র সূত্রযুক্ত পৃষ্ঠাতেই হেড ট্যাগ ইনজেক্ট করে
const head_tags = mathHeadHtml('/font/math.woff2')
```

## বৈশিষ্ট্য

- লেক্সিক্যাল ও AST কম্পাইলেশন থেকে নেটিভ `<math>`, `semantics` ও `<annotation encoding="application/x-tex">` আউটপুট
- সাবস্ক্রিপ্ট-সুপারস্ক্রিপ্ট, ভগ্নাংশ, মূলক, ম্যাট্রিক্স, `cases`, `align`, গ্রিক অক্ষর ও ক্যালকুলাস অপারেটর সমর্থিত
- সেল্ফ-হোস্টেড `font/math.woff2` (Latin Modern Math), `ui/markdown`-এর সাথে প্রয়োজনমতো ডাইনামিক লোড; সূত্রবিহীন পৃষ্ঠায় ফন্ট ও স্ক্রিপ্টের কোনো ওভারহেড নেই
