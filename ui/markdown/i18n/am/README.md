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
- Frontmatter፣ GFM ሰንጠረዦች፣ የተግባር ቼክቦክሶች፣ የGitHub Alert ማጠቃለያ ክፍሎች እና የርዕስ አንኮል TOCን ይደግፋል።
- የተዋሃደ ስቴት ማሽን XSS ማጣሪያን ያካትታል (`javascript:`፣ `vbscript:`፣ ከምስል ውጭ ያሉ `data:` እና አደገኛ ታግዎች/ኢቨንቶችን ይከላከላል)።
- የዋጋ `$100` እና የመስመር ውስጥ ፎርሙላ `$E=mc^2$` / `$$...$$`ን በራሱ ይለያል፣ በአስፈላጊነትም `../math/_.js`ን በዳይናሚክ ያስገባል።
