# math ਹਲਕਾ-ਫੁਲਕਾ LaTeX ਨੂੰ ਨੇਟਿਵ MathML ਵਿੱਚ ਬਦਲਣ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਫੌਂਟ ਲੋਡ ਕਰਨ ਲਈ

ਬਿਨਾਂ ਕਿਸੇ ਨਿਰਭਰਤਾ ਦੇ, ਸ਼ੁੱਧ JS ਨਾਲ ਬਣਿਆ LaTeX ਗਣਿਤਿਕ ਸੂਤਰ ਵਿਸ਼ਲੇਸ਼ਣਕਰਤਾ ਅਤੇ ਨੇਟਿਵ MathML ਕੰਪਾਈਲਰ, ਜਿਸ ਵਿੱਚ ਆਪਣੇ ਆਪ ਹੋਸਟ ਕੀਤਾ Latin Modern Math WOFF2 ਫੌਂਟ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਇੰਜੈਕਟ ਕਰਨ ਵਾਲਾ ਟੂਲ ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ ਸ਼ਾਮਲ ਹੈ।

## ਵਰਤੋਂ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ਕਲਾਇੰਟ ਪਾਸੇ ਲੋੜ ਅਨੁਸਾਰ @font-face ਅਤੇ ਸੈੱਟਿੰਗ ਸ਼ੈਲੀਆਂ ਇੰਜੈਕਟ ਕਰੋ
mathFontEnsure()

// ਸਟੈਟਿਕ ਸਾਈਟ ਜਨਰੇਸ਼ਨ (SSG) ਵਿੱਚ ਸਿਰਫ਼ ਸੂਤਰਾਂ ਵਾਲੇ ਪੰਨਿਆਂ ਦੇ ਹੈੱਡਰ ਵਿੱਚ ਟੈਗ ਇੰਜੈਕਟ ਕਰੋ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ

- ਲੈਕਸਿਕਲ ਅਤੇ AST ਕੰਪਾਈਲੇਸ਼ਨ ਨੇਟਿਵ `<math>`, `semantics` ਅਤੇ `<annotation encoding="application/x-tex">` ਆਉਟਪੁੱਟ ਕਰਦੀ ਹੈ
- ਸਪੀਸ਼ ਅਤੇ ਸਬਸਕ੍ਰਿਪਟ, ਭਿੰਨ, ਮੂਲ, ਮੈਟ੍ਰਿਕਸ, `cases`, `align`, ਗ੍ਰੀਕ ਅੱਖਰ ਅਤੇ ਕੈਲਕੁਲਸ ਓਪਰੇਟਰਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ
- ਆਪਣੇ ਆਪ ਹੋਸਟ ਕੀਤਾ `font/math.woff2` (Latin Modern Math), `ui/markdown` ਨਾਲ ਮਿਲ ਕੇ ਲੋੜ ਅਨੁਸਾਰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ ਲੋਡ ਹੁੰਦਾ ਹੈ; ਸੂਤਰਾਂ ਤੋਂ ਰਹਿਤ ਪੰਨਿਆਂ 'ਤੇ ਫੌਂਟ ਅਤੇ ਸਕ੍ਰਿਪਟ ਦਾ ਕੋਈ ਓਵਰਹੈੱਡ ਨਹੀਂ
