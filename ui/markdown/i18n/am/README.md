# የ Markdown ዜሮ-ሬጉላር-ኢክስፕረሽን ስቴት ማሽን ትንታኝ

በንጹሕ JS ስቴት ማሽን የተገነባ CommonMark / GFM / Frontmatter / Math Markdown ትንታኔ እና HTML ኮምፓይለር፤ ዋናው የትንታኔ ኮድ ዜሮ ሬጉላር ኢክስፕረሽን ይጠቀማል፣ የተዋሃደ HTML ደህንነት ማጣሪያን ያካትታል እና ፎርሙላዎችን ለማቅረጽ `ui/math`ን በአስፈላጊነት በዳይናሚክ ያስገባል።

## አጠቃቀም

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` እና `toHtml(md_text, opt)` የማቅረቢያ አማራጮችን በጋራ ይጠቀማሉ። `mdOptions()`ን በተደጋጋሚ ሲጠራ ለየቅርጽ ልዩ ኢንስታንስ ይፈጠራል።

- `setBreaks`፣ `setStripH1`፣ `setHeadingIds` እና `setExtBlank` በቅደም ተከተል የመስመር መሰብሰብን፣ የመጀመሪያ ደረጃ ርዕሶችን ማስወገድን፣ የርዕስ መለያዎችን ማመንጨትን እና ውጫዊ ሊንኮችን በአዲስ መስኮት ማክፈትን ይቆጣጠራሉ።
- `setPrefix(href_prefix, src_prefix = '')` የሊንክ እና የሪሶርስ ቅድመ-ቅጥያዎችን በአንድ ጊዜ ያዘጋጃል፤ የሪሶርስ ቅድመ-ቅጥያ ባዶ ሲሆን የሊንክ ቅድመ-ቅጥያውን እንደገና ይጠቀማል።
- `setHrefResolve(resolve)` የሚፈጠር የሊንክ ማብራሪያ ፋንክሽን ያስገባል፤ ፊርማው `resolve(raw, is_img)` ሲሆን `is_img` የምስል አድራሻን ይለያያል። ባዶ ያልሆነ ስትሪንግ ሲመለስ በቅድሚያ ይጠቀማል፤ ባዶ እሴት ሲመለስ ወደ ቅድመ-ቅጥያዎቹ ማገናኘት ይመለሳል።
- `setMathRender(render)` የማዕድን ማቅረቢያ ፋንክሽንን ያስገባል፤ ፊርማው `render(tex, display)` ሲሆን `display` እውነት ሲሆን የብሎክ ደረጃ ማዕድን ይቀርጻል። ሲዘለል መነሻውን MathML ይመልሳል።
- `setMathFont(url)` በአሲንክሮኒስ ማቅረቢያ ጊዜ ለመጫን የሚውል የፊደል ስታይል ሺት ይወስናል፤ ባዶ ስትሪንግ ሲሆን ጭነቱን ይዘጋል።
- `parse(md_text = '')` የብሎክ ደረጃ AST፣ `meta` እና `has_math`ን ይመልሳል። `mdBrief(md_text = '')` ደግሞ `[title, body, meta]`ን ይመልሳል። `render(md_text = '', opt?)` እና `toHtml(md_text = '', opt?)` ደግሞ `{ html, title, desc, toc_li, meta, has_math }`ን ይመልሳሉ።

## ባህሪያት

- ዜሮ ሬጉላር ኢክስፕረሽን ያለው ሙሉ በሙሉ የታህል ስቴት ማሽን፤ በብራውዘር፣ Node እና Bun ጋር ይስማማል።
- Frontmatterን (በብቻው የሚያሳየ ገጽታዎች `tag`፣ `date`፣ `author`፣ `publish` ብቻ ናቸው፣ ሁሉም ማቅረብ ይቻላሉ፤ `tag` በ `#a #b` ወይም ማጠቃለያ ጽሑፍ ይጻፈራል፤ `publish: false` የተመደበ ገጽታዎች በግንባታ ሁኔታ እንደ ክፍለ-ጽሑፍ ይመለከታሉ፣ በትራት ግንባታ ጊዜ ደገሞ ይታትናሉ፤ ርዕስ ቀዳሚው H1 ብቻ ይወሰዳል)፣ GFM ጠቋሚዎች፣ ተግባር ክፍያ ቦክሶች፣ GitHub Alert ግላጭ ቦክሶች፣ ርዕስ አንክር TOC ይደግፋል
- የተዋሃደ ስቴት ማሽን XSS ማጣሪያን ያካትታል (`javascript:`፣ `vbscript:`፣ ከምስል ውጭ ያሉ `data:` እና አደገኛ ታግዎች/ኢቨንቶችን ይከላከላል)።
- የዋጋ `$100` እና የመስመር ውስጥ ፎርሙላ `$E=mc^2$` / `$$...$$`ን በራሱ ይለያል፣ በአስፈላጊነትም `../math/_.js`ን በዳይናሚክ ያስገባል።
