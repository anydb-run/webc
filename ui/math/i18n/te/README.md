# math తేలికపాటి LaTeX నుంచి నేటివ్ MathML కు మార్చడం మరియు అవసరానుసారం ఫాంట్ లోడ్ చేయడం

నిర్భరతలు లేని, పూర్తిగా JS అమలుతో పనిచేసే LaTeX గణిత సూత్రాల విశ్లేషణ మరియు నేటివ్ MathML కంపైలర్; స్వయంగా హోస్ట్ చేసిన Latin Modern Math WOFF2 ఫాంట్ మరియు అవసరానుసారం ఇంజెక్షన్ సాధనం సహితం.

## ఉపయోగ విధానం

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// క్లయింట్ వైపు అవసరానుసారం @font-face మరియు టైపోగ్రఫీ శైలులను ఇంజెక్ట్ చేయడం
mathFontEnsure()

// స్టాటిక్ సైట్ జనరేషన్ (SSG) సందర్భంలో సూత్రాలు ఉన్న పేజీలకు మాత్రమే హెడర్ ట్యాగ్‌లను ఇంజెక్ట్ చేయడం
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ప్రత్యేకతలు

- లెక్సికల్ మరియు AST కంపైలేషన్ ద్వారా నేటివ్ `<math>`, `semantics` మరియు `<annotation encoding="application/x-tex">` లు అవుట్‌పుట్
- ఎగువ-అడుగు సూచికలు, భిన్నాలు, మూలాలు, మ్యాట్రిక్స్‌లు, `cases`, `align`, గ్రీక్ అక్షరాలు మరియు కలన సంక్రియలకు మద్దతు
- స్వయంగా హోస్ట్ చేసిన `font/math.woff2` (Latin Modern Math), `ui/markdown` తో అవసరానుసారం డైనమిక్‌గా లోడ్ చేయడం; సూత్రాలు లేని పేజీలకు ఫాంట్ లేదా స్క్రిప్ట్ ఖర్చు లేదు
