# የ Markdown ዜሮ-ሬጉላር-ኢክስፕረሽን ስቴት ማሽን ትንታኝ

በንጹሕ JS ስቴት ማሽን የተገነባ CommonMark / GFM / Frontmatter / Math Markdown ትንታኔ እና HTML ኮምፓይለር፤ ዋናው የትንታኔ ኮድ ዜሮ ሬጉላር ኢክስፕረሽን ይጠቀማል፣ የተዋሃደ HTML ደህንነት ማጣሪያን ያካትታል እና ፎርሙላዎችን ለማቅረጽ `ui/math`ን በአስፈላጊነት በዳይናሚክ ያስገባል።

## አጠቃቀም

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// አሲንክሮኒስ ሪንደሪንግ፦ የሂሳብ ፎርሙላ ሲገኝ ብቻ ui/mathን እና WOFF2 ፊደልን በዳይናሚክ ያጫን።
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// ሲንክሮኒስ ትንታኔ እና ሪንደሪንግ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## ባህሪያት

- ዜሮ ሬጉላር ኢክስፕረሽን ያለው ሙሉ በሙሉ የታህል ስቴት ማሽን፤ በብራውዘር፣ Node እና Bun ጋር ይስማማል።
- Frontmatterን ይደግፋል (`tag`፣ `date`፣ `author`፣ `publish`ን ብቻ ይለይ፤ ሁሉም ሊዘለዉ ይችላሉ፤ `tag: #a #b` ወይም የዝርዝር ቅርጽ፣ `publish: false` ያላቸው ገጾች በመገንባት ጊዜ በቀጥታ ይዘለዋሉ፣ ርዕስ ግን የመጀመሪያውን H1 ብቻ ይወስዳል)፣ የGFM ሰንጠረዦችን፣ የተግባር ቼክቦክሶችን፣ የGitHub Alert ማጣቀሻ ክፍሎችን፣ የርዕስ አንኮል TOCንም ይደግፋል
- የተዋሃደ ስቴት ማሽን XSS ማጣሪያን ያካትታል (`javascript:`፣ `vbscript:`፣ ከምስል ውጭ ያሉ `data:` እና አደገኛ ታግዎች/ኢቨንቶችን ይከላከላል)።
- የዋጋ `$100` እና የመስመር ውስጥ ፎርሙላ `$E=mc^2$` / `$$...$$`ን በራሱ ይለያል፣ በአስፈላጊነትም `../math/_.js`ን በዳይናሚክ ያስገባል።
