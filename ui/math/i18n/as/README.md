# math হালকা LaTeX-ক মূল MathML-লৈ ৰূপান্তৰ আৰু প্ৰয়োজন অনুসৰি ফণ্ট লোড কৰা

শূন্য-নিৰ্ভৰশীল, সম্পূৰ্ণ JS-ৰে নিৰ্মিত LaTeX গাণিতিক সূত্ৰ বিশ্লেষক আৰু মূল MathML কম্পাইলাৰ; ইয়াত স্ব-হোষ্ট কৰা Latin Modern Math WOFF2 ফণ্ট আৰু প্ৰয়োজন অনুসৰি ইনজেক্ট কৰা সঁজুলি অন্তৰ্ভুক্ত।

## ব্যৱহাৰ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ক্লায়েণ্ট-পক্ষত প্ৰয়োজন অনুসৰি @font-face আৰু টাইপছেটিং শৈলী ইনজেক্ট কৰা
mathFontEnsure()

// ষ্টেটিক ছাইট জেনেৰেচন (SSG)-ত কেৱল সূত্ৰ থকা পৃষ্ঠাসমূহতে হেডাৰ টেগ ইনজেক্ট কৰা
const head_tags = mathHeadHtml('/font/math.woff2')
```

## বৈশিষ্ট্য

- লেক্সিকেল আৰু AST কম্পাইলেচনে মূল `<math>`, `semantics` আৰু `<annotation encoding="application/x-tex">` আউটপুট কৰে
- ঊৰ্ধাংক/নিম্নাংক, ভগ্নাংশ, মূলচিহ্ন, ম্যাট্ৰিক্স, `cases`, `align`, গ্ৰীক আখৰ আৰু কেলকুলাছ অপাৰেটৰ সমৰ্থন কৰে
- স্ব-হোষ্ট কৰা `font/math.woff2` (Latin Modern Math); `ui/markdown`-ৰ সৈতে মিলি প্ৰয়োজন অনুসৰি ডাইনামিকভাৱে লোড কৰা হয়, সূত্ৰ নথকা পৃষ্ঠাত ফণ্ট আৰু স্ক্ৰিপ্টৰ কোনো অতিৰিক্ত খৰচ নহয়
