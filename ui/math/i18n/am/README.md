# math ቀላል LaTeXን ወደ ተፈጥሯዊ MathML ለመለወጥ እና ፊደላትን በፍላጎት ለመጫን

በንጹሕ JS የLaTeX ቀመሮችን ወደ ተፈጥሯዊ MathML ይቀርጻል። ከ[Markdown](../../../markdown/i18n/zh/README.md) ጋር የ[scan](../../../scan/i18n/zh/README.md)ን የምልክት ማጥናት፣ የጥምዝ ማጣመር እና የመሸፈኛ ሎጂክ ይካፈላል፤ የሦስተኛ ወገን የመተርጎም ጥገኝነት የለውም።

## የማስገቢያ ዋና ነጥቦች

አነስተኛው መጠቀም `mathml(tex)` የመስመር ውስጥ ቀመርን HTML ስትሪንግ ይመልሳል። በተናጠል መስመር ለማስገባት ሁለተኛውን መለኪያ እንደ `true` ያስገቡ። በዳራ ወገን `mathFontEnsure(url)`ን ለፊንጤ መጫን ለመጠቀም ይችላሉ፤ ለስታቲክ ገጾች ደግሞ `mathHeadHtml(url)`ን ለራስ ይዘት ለመፍጠር ይጠቀሙ።

## አጠቃቀም

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ለስታቲክ ጣቢያ ማመንጨት (SSG) የራስ መለያዎችን በቀመር ያላቸው ገጾች ላይ ብቻ በ`site.nt math.font` ኮንፊገሬሽን መሠረት ያስገባል
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## ባህሪያት

- የላይኛው ደረጃ አገላለጾችን በየአንዱ ይተርጉም ይወጣል፤ የቀመሩን ምንጭ ደግሞ በ`<annotation encoding="application/x-tex">` ውስጥ ይጠብቃል
- ከላይና ከታች ምልክቶችን፣ ሰደቦችን፣ ሥር ምልክቶችን፣ ማትሪክሶችን፣ `cases`፣ `align`፣ የግሪክ ፊደላትን እና የካልኩለስ ኦፕሬተሮችን ይደግፋል
- ሞዱሎችን በሚያስገቡበት ጊዜ `18s@0.2.26/m.css` በራሱ በዳይናሚክ ይጫናል። ጣቢያው በ`site.nt` ውስጥ ያለውን `math.font` በመጠቀም ኮንፊገሬሽኑን ሊቀይር ይችላል፤ ቀመር የሌላቸው ገጾች ምንም የፊንጤ እና የስክሪፕት ጭነት አይኖራቸውም

## መለኪያዎች እና የሚወጡት

- በነባሪ የሚወጣው `mathml(tex, block = false)` ነው፤ `tex` የLaTeX ምንጭ ሲሆን፣ `block` `true` ከሆነ `display="block"`ን ይጨምራል፣ እናም ተፈጥሯዊ MathML ስትሪንግ ይመልሳል።
- `mathFontEnsure(css_url = '', doc = globalThis.document)`፦ የፊንጤ ስታይል ሼትን እና መሠረታዊ የስልት ደንቦችን ወደ ሰነዱ ያስገባል፤ `doc` ከሌለ `false` ይመልሳል። የመጀመሪያው ማስገቢያ `true`ን ሲመልስ፣ ከወዲሃ የሚገኝ ወይም ተመሳሳይ ይዘት ያለው ስታይል ከሆነ `false` ይመልሳል። የተለየ `css_url` መስጠት የቀድሞውን የግንኙነት አድራሻ ያዘምናል።
- `mathHeadHtml(css_url = MATH_CSS_URL)`፦ ለስታቲክ ገጾች በራስ ለመጠቀም የሚሆኑትን `<link data-webc-math>` እና የውስጥ `<style data-webc-math>` ስትሪንጎች ይፈጥራል።
- `MATH_CSS`፣ `MATH_CSS_URL` እና `MATH_FONT_FAMILY` የሚባሉትን ቋሚዎች ይወጣል፤ እነሱም በቅደም ተከተል መሠረታዊ የስልት ደንቦችን፣ የነባሪ ፊንጤ አድራሻን እና የፊንጤ ቤተሰብ ስም `m`ን ይሰጣሉ።
