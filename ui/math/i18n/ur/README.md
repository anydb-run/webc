# math ہلکا پھلکا LaTeX سے نیٹو MathML میں تبدیلی اور حسبِ ضرورت فونٹ لوڈنگ

صفر انحصار، خالص JS پر مبنی LaTeX ریاضیاتی فارمولوں کا تجزیہ اور نیٹو MathML کمپائلر، جس میں خود میزبان Latin Modern Math WOFF2 فونٹ اور حسبِ ضرورت انجیکشن ٹولز شامل ہیں۔

## استعمال

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// کلائنٹ سائیڈ پر حسبِ ضرورت @font-face اور ٹائپوگرافی اسٹائلز انجیکٹ کریں
mathFontEnsure()

// اسٹیک سائٹ جنریشن (SSG) میں صرف فارمولے رکھنے والے صفحات کے ہیڈر میں ٹیگ انجیکٹ کریں
const head_tags = mathHeadHtml('/font/math.woff2')
```

## خصوصیات

- لیکسیکل اور AST کمپائلنگ سے نیٹو `<math>`، `semantics` اور `<annotation encoding="application/x-tex">` تیار ہوتے ہیں
- سپر اسکرپٹ، سبسکرپٹ، کسر، جڑ، میٹرکس، `cases`، `align`، یونانی حروف اور کیلکولس آپریٹرز کی حمایت
- خود میزبان `font/math.woff2` (Latin Modern Math)، `ui/markdown` کے ساتھ حسبِ ضرورت ڈائنامک لوڈنگ؛ فارمولے نہ رکھنے والے صفحات پر فونٹ اور اسکریپٹ کا کوئی اضافی بوجھ نہیں
