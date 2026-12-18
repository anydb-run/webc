# math ቀላል LaTeXን ወደ ተፈጥሯዊ MathML ለመለወጥ እና ፊደላትን በፍላጎት ለመጫን

በምንም ጥገኝነት ያልተመሰረተ፣ በንጹህ JS የተገነባ የLaTeX የሒሳብ ቀመር ትንታኔ እና ተፈጥሯዊ MathML ኮምፓይለር፤ በውስጡ የተካተተውን Latin Modern Math WOFF2 ፊደል በራሱ ማስተናገድ እና በፍላጎት የማስገባት መሣሪያ ይዟል።

## አጠቃቀም

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// በደንበኛው ወገን @font-face እና የቅርጸት ስታይሎችን በፍላጎት ማስገባት
mathFontEnsure()

// በቋሚ ጣቢያ ማመንጨት (SSG) ላይ፣ ቀመሮች ያሉባቸውን ገጾች ብቻ ለመጠቀም የራስ ምልክቶችን ያስገባል
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ባህሪያት

- የሊክሲክ እና AST ኮምፓይለሩ ተፈጥሯዊ `<math>`፣ `semantics` እና `<annotation encoding="application/x-tex">` ያመነጫል
- ከላይና ከታች ምልክቶችን፣ ሰደቦችን፣ ሥር ምልክቶችን፣ ማትሪክሶችን፣ `cases`፣ `align`፣ የግሪክ ፊደላትን እና የካልኩለስ ኦፕሬተሮችን ይደግፋል
- `font/math.woff2` (Latin Modern Math) በራሱ ማስተናገድ፤ `ui/markdown`ን በመጠቀም በፍላጎት በዳይናሚክ ሁኔታ ይጫናል፣ ቀመሮች የሌሏቸው ገጾች ምንም የፊደል እና የስክሪፕት ወጪ የላቸውም
