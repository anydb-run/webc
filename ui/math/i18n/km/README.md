# math បម្លែង LaTeX ស្រាលទៅជា MathML ដើម និងផ្ទុកអក្សរតាមតម្រូវការ

កម្មវិធីបកស្រាយរូបមន្តគណិតវិទ្យា LaTeX និងបម្លែងទៅជា MathML ដើម ដែលអនុវត្តដោយ JS សុទ្ធ គ្មានអាស្រ័យលើបណ្តុំឈុតណាមួយ ហើយបញ្ចូលជាមួយអក្សរ Latin Modern Math WOFF2 ដែលផ្តល់ជូនដោយខ្លួនឯង និងឧបករណ៍ចាក់តាមតម្រូវការ។

## របៀបប្រើ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ចាក់ @font-face និងរចនាប័ទ្មប្រតិទិនតាមតម្រូវការនៅខាងអ្នកប្រើ
mathFontEnsure()

// សម្រាប់ការបង្កើតគេហទំព័រស្ថិតស្ថេរ (SSG) ត្រូវចាក់ស្លាកក្បាលតែនៅក្នុងទំព័រដែលមានរូបមន្តប៉ុណ្ណោះ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## លក្ខណៈពិសេស

- ការបកស្រាយវាក្យសាស្ត្រ និង AST ផលិតចេញជា `<math>` ដើម, `semantics` និង `<annotation encoding="application/x-tex">`
- គាំទ្រស្វាយស៊ីម និងស្គូរស៊ីម, ប្រភាគ, ឫស, ម៉ាទ្រីស, `cases`, `align`, អក្សរក្រិក និងអូបេរ៉ាទ័រគណនាឌីផេរ៉ង់ស្យែល
- ផ្តល់ជូនដោយខ្លួនឯង `font/math.woff2` (Latin Modern Math) រួមជាមួយ `ui/markdown` ដើម្បីផ្ទុកដោយឌីណាមិកតាមតម្រូវការ ហើយទំព័រដែលគ្មានរូបមន្តមិនមានការប្រើប្រាស់អក្សរ និងស្គ្រីបទេ
