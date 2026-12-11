# math ହାଲୁକା LaTeX ରୁ ମୂଳ MathML ଏବଂ ଆବଶ୍ୟକତା ଅନୁସାରେ ଫଣ୍ଟ ଲୋଡ଼ିଂ

କୌଣସି ନିର୍ଭରତା ବିହୀନ, ଶୁଦ୍ଧ JS ମାଧ୍ୟମରେ କାର୍ଯ୍ୟକ୍ରିୟାରମ୍ବକ LaTeX ଗଣିତୀୟ ସୂତ୍ର ବିଶ୍ଳେଷଣ ଏବଂ ମୂଳ MathML କମ୍ପାଇଲର; ଏଥିରେ ସ୍ୱୟଂ-ହୋଷ୍ଟ କରାଯାଇଥିବା Latin Modern Math WOFF2 ଫଣ୍ଟ ଏବଂ ଆବଶ୍ୟକତା ଅନୁସାରେ ଇଞ୍ଜେକ୍ସନ୍ ଉପକରଣ ଅନ୍ତର୍ଭୁକ୍ତ।

## ବ୍ୟବହାର

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// କ୍ଲାଏଣ୍ଟ ପକ୍ଷରେ ଆବଶ୍ୟକତା ଅନୁସାରେ @font-face ଏବଂ ଟାଇପସେଟିଂ ଶୈଳୀ ଇଞ୍ଜେକ୍ଟ କରିବା
mathFontEnsure()

// ଷ୍ଟାଟିକ୍ ସାଇଟ୍ ଜେନେରେସନ୍ (SSG) କେବଳ ସୂତ୍ର ଥିବା ପୃଷ୍ଠାରେ ହେଡର ଟ୍ୟାଗ୍ ଇଞ୍ଜେକ୍ଟ କରେ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ବୈଶିଷ୍ଟ୍ୟ

- ଲେକ୍ସିକାଲ୍ ଏବଂ AST କମ୍ପାଇଲେସନ୍ ଦ୍ୱାରା ମୂଳ `<math>`, `semantics` ଏବଂ `<annotation encoding="application/x-tex">` ଆଉଟପୁଟ୍
- ସପ୍‌ରିସ୍କ୍ରିପ୍ଟ୍, ସବସ୍କ୍ରିପ୍ଟ୍, ଫ୍ରାକ୍ସନ୍, ରୁଟ୍, ମ୍ୟାଟ୍ରିକ୍ସ, `cases`, `align`, ଗ୍ରୀକ୍ ଅକ୍ଷର ଏବଂ କ୍ୟାଲ୍କୁଲସ୍ ଅପରେଟର ସମର୍ଥନ କରେ
- ସ୍ୱୟଂ-ହୋଷ୍ଟ କରାଯାଇଥିବା `font/math.woff2` (Latin Modern Math), `ui/markdown` ସହ ଆବଶ୍ୟକତା ଅନୁସାରେ ଡାଇନାମିକ୍ ଲୋଡ଼ିଂ; ସୂତ୍ର ନଥିବା ପୃଷ୍ଠାରେ ଫଣ୍ଟ ଓ ସ୍କ୍ରିପ୍ଟ ଖର୍ଚ୍ଚ ଶୂନ୍ୟ
