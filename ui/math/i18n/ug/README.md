# math يېنىك LaTeX نى ئەسلى MathML غا ئايلاندۇرۇش ۋە زۆرۈرلىككە قاراپ شىرىت يۈكلەش

ھېچقانداق تايانچسىز، ساپ JS بىلەن ئەمەلگە ئاشۇرۇلغان LaTeX ماتېماتىكىلىق فورمۇلا تەھلىل قىلغۇ ۋە ئەسلى MathML تەرجىمانى؛ ئىچىگە ئۆز مۇلازىمىتىدىكى Latin Modern Math WOFF2 شىرىتى ۋە زۆرۈرلىككە قاراپ سېخىش قورالى قوشۇلغان.

## ئىشلىتىش ئۇسۇلى

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// خېرىدار تەرەپتە @font-face ۋە تىپ بېجىرىش ئۇسلۇبىنى زۆرۈرلىككە قاراپ سېخىش
mathFontEnsure()

// تۇراقلىق تور بېكىتى ھاسىل قىلىش (SSG) دا پەقەت فورمۇلا بار بەتلەردە ھېد بەلگىسىنى سېخىدۇ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ئالاھىدىلىكلەر

- لېكسىكا ۋە AST تەرجىمە قىلىپ، ئەسلى `<math>`، `semantics` ۋە `<annotation encoding="application/x-tex">` نى چىقىرىدۇ
- ئۈستى-ئاستى كۆرسىتىلگۈچى، كەسەر، يىغماق، ماترىتسا، `cases`، `align`، گىرېك ھەرپلىرى ۋە ھېسابلىش ئوپېراتورلىرىنى قوللايدۇ
- ئۆز مۇلازىمىتىدىكى `font/math.woff2` (Latin Modern Math) نى `ui/markdown` بىلەن بىرلىكتە زۆرۈرلىككە قاراپ دىنامىكىلىق يۈكلەيدۇ؛ فورمۇلا يوق بەتلەردە شىرىت ۋە سكرىپت سەرپىياتى نۆل
