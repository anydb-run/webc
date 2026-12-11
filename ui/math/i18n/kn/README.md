# math ಹಗುರ LaTeX ಅನ್ನು ನೇಟಿವ್ MathML ಆಗಿ ಪರಿವರ್ತಿಸುವುದು ಮತ್ತು ಅಗತ್ಯಾನುಸಾರ ಫಾಂಟ್ ಲೋಡ್‌ಇಂಗ್

ಯಾವುದೇ ಡಿಪೆಂಡೆನ್ಸಿ ಇಲ್ಲದೆ, ಶುದ್ಧ JS ಮೂಲಕ ಅನುಷ್ಠಾನಗೊಳಿಸಿದ LaTeX ಗಣಿತ ಸೂತ್ರ ಪಾರ್ಸರ್ ಮತ್ತು ನೇಟಿವ್ MathML ಕಂಪೈಲರ್, ಒಳಗೊಂಡಿರುವ ಸ್ವಯಂ-ಹೋಸ್ಟ್ Latin Modern Math WOFF2 ಫಾಂಟ್ ಮತ್ತು ಅಗತ್ಯಾನುಸಾರ ಇಂಜೆಕ್ಷನ್ ಟೂಲ್.

## ಬಳಕೆ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ಕ್ಲೈಂಟ್‌ನಲ್ಲಿ ಅಗತ್ಯಾನುಸಾರ @font-face ಮತ್ತು ಟೈಪೋಗ್ರಫಿ ಶೈಲಿಗಳನ್ನು ಇಂಜೆಕ್ಟ್ ಮಾಡಿ
mathFontEnsure()

// ಸ್ಥಿರ ಸೈಟ್ ಜನರೇಷನ್ (SSG) ನಲ್ಲಿ ಸೂತ್ರಗಳನ್ನು ಹೊಂದಿರುವ ಪುಟಗಳಲ್ಲಿ ಮಾತ್ರ ಹೆಡರ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಇಂಜೆಕ್ಟ್ ಮಾಡಿ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ವೈಶಿಷ್ಟ್ಯಗಳು

- ಲೆಕ್ಸಿಕಲ್ ಮತ್ತು AST ಕಂಪೈಲೇಷನ್‌ನಿಂದ ನೇಟಿವ್ `<math>`, `semantics` ಮತ್ತು `<annotation encoding="application/x-tex">` ಉತ್ಪನ್ನಿಸಲಾಗುತ್ತದೆ
- ಸೂಪರ್‌ಸ್ಕ್ರಿಪ್ಟ್/ಸಬ್‌ಸ್ಕ್ರಿಪ್ಟ್, ಭಿನ್ನರಾಶಿ, ಮೂಲರಾಶಿ, ಮ್ಯಾಟ್ರಿಕ್ಸ್, `cases`, `align`, ಗ್ರೀಕ್ ಅಕ್ಷರಗಳು ಮತ್ತು ಕಲನಶಾಸ್ತ್ರ ಆಪರೇಟರ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ
- ಸ್ವಯಂ-ಹೋಸ್ಟ್ `font/math.woff2` (Latin Modern Math), `ui/markdown` ಜೊತೆಗೆ ಅಗತ್ಯಾನುಸಾರವಾಗಿ ಡೈನಾಮಿಕ್ ಆಗಿ ಲೋಡ್‌ ಮಾಡಲಾಗುತ್ತದೆ; ಸೂತ್ರಗಳಿಲ್ಲದ ಪುಟಗಳಲ್ಲಿ ಫಾಂಟ್ ಮತ್ತು ಸ್ಕ್ರಿಪ್ಟ್ ವೆಚ್ಚ ಸಂಪೂರ್ಣವಾಗಿ ಶೂನ್ಯ
