# វិភាគករ Markdown ម៉ាស៊ីនស្ថានភាពគ្មានប្រើប្រាស់ប្រព័ន្ធប្រៀបធៀប

រចនាដោយម៉ាស៊ីនស្ថានភាព JS សុទ្ធ សម្រាប់វិភាគ CommonMark / GFM / Frontmatter / Math Markdown និងបំព្រឿន HTML។ កូដវិភាគស្នូលមិនប្រើប្រាស់ប្រព័ន្ធប្រៀបធៀបទាល់តែសោះ មានប្រព័ន្ធន័រ HTML សុវត្ថិភាពដែលមានរចនាសម្ព័ន្ធដូចគ្នា ហើយនាំចូល `ui/math` ដោយស្វ័យប្រវត្តិតាមតម្រូវការ ដើម្បីបង្ហាញរូបមន្ត។

## របៀបប្រើ

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` និង `toHtml(md_text, opt)` ប្រើជម្រើសរ៉េនឌ័ររួមគ្នា។ រាល់ការហៅ `mdOptions()` បង្កើតអ៊ីនស្តង់សរធាតុច្បាស់លាស់។

- `setBreaks`、`setStripH1`、`setHeadingIds` និង `setExtBlank` គ្រប់គ្រងការប្តូរខ្សែ ការលុបចំណងជើងកម្រិត 1 ការបង្កើត ID ចំណងជើង និងការបើកតំណខាងក្រៅក្នុងបង្អួចថ្មី រៀងៗខ្លួន។
- `setPrefix(href_prefix, src_prefix = '')` កំណត់មូលដ្ឋានតំណភ្ជាប់ និងមូលដ្ឋានធនធានក្នុងពេលតែមួយ។ បើមូលដ្ឋានធនធានទទេ វាប្រើមូលដ្ឋានតំណភ្ជាប់វិញ។
- `setHrefResolve(resolve)` កំណត់អនុគមន៍ដោះស្រាយតំណភ្ជាប់ផ្ទាល់ខ្លួន ដែលមានហត្ថលេខា `resolve(raw, is_img)` ដោយ `is_img` បំបែកអាសយដ្ឋានរូបភាព។ បើត្រឡប់មកស្ត្រីងមិនទទេ វាមានអាទិភាពក្នុងការប្រើ ហើយបើត្រឡប់មកតម្លៃទទេ វាត្រឡប់ទៅប្រើការភ្ជាប់មូលដ្ឋានវិញ។
- `setMathRender(render)` បញ្ចូលអនុគមន៍រ៉េនឌ័ររូបមន្ត ដែលមានហត្ថលេខា `render(tex, display)` ដោយ `display` ជាពិតនោះរ៉េនឌ័ររូបមន្តកម្រិតប្លុក។ បើមិនបានបញ្ជាក់ វាត្រឡប់មក MathML លំនាំដើម។
- `setMathFont(url)` កំណត់សៀវភៅរចនាអក្សរដែលត្រូវផ្ទុកពេលរ៉េនឌ័រអសមកាល ហើយស្ត្រីងទទេបិទការផ្ទុក។
- `parse(md_text = '')` ត្រឡប់មក AST កម្រិតប្លុក ព័ត៌មាន `meta` និង `has_math`។ `mdBrief(md_text = '')` ត្រឡប់មក `[title, body, meta]`។ `render(md_text = '', opt?)` និង `toHtml(md_text = '', opt?)` ត្រឡប់មក `{ html, title, desc, toc_li, meta, has_math }`។

## លក្ខណៈពិសេស

- ម៉ាស៊ីនស្ថានភាពដែលប្រើតែអក្សរ គ្មានប្រើប្រាស់ប្រព័ន្ធប្រៀបធៀប ដំណើរការលើកម្មវិធីរុករក, Node និង Bun
- គាំទ្រ Frontmatter (កំណត់ស្គាល់តែ `tag` `date` `author` `publish` អាចលម្អង់បានទាំងអស់ `tag` គាំទ្រ `#a #b` ឬក្បួនសរសេរជាបញ្ជី ទំព័រដែលដាក់សញ្ញា `publish: false` នៅរបៀបអភិវឌ្ឍន៍មើលជា draft នៅពេល build បោះពុតរំលង ចំណងជើងយកតែ H1 ដំបូង) តារាង GFM ក្នូលធាតុ GitHub Alert blockquote ព្រួញចំណងជើង TOC
- មានប្រព័ន្ធន័រ XSS ដោយម៉ាស៊ីនស្ថានភាពដែលមានរចនាសម្ព័ន្ធដូចគ្នា (រារាំង `javascript:`, `vbscript:`, `data:` ដែលមិនមែនជារូបភាព និងស្លាក/ព្រឹត្តិការណ៍ដែលមានគ្រោះថ្នាក់)
- បែងចែកដោយស្វ័យប្រវត្តិរវាងតម្លៃ `$100` និងរូបមន្តក្នុងខ្លឹមសារ `$E=mc^2$` / `$$...$$` ហើយនាំចូល `../math/_.js` ដោយស្វ័យប្រវត្តិតាមតម្រូវការ
