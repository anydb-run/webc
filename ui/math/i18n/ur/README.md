# math ہلکا پھلکا LaTeX سے نیٹو MathML میں تبدیلی اور حسبِ ضرورت فونٹ لوڈنگ

خالص JS کے ذریعے LaTeX فارمولوں کو native MathML میں compile کیا جاتا ہے۔ [Markdown](../../../markdown/i18n/zh/README.md) کے ساتھ [scan](../../../scan/i18n/zh/README.md) کا character scanning، bracket pairing اور escaping logic مشترک ہے، کوئی third-party parser dependency موجود نہیں۔

## انضمام کے اہم نکتے

سب سے مختصر call `mathml(tex)` inline formula کے لیے HTML string return کرتا ہے۔ الگ line لینے کے لیے دوسرے parameter کے طور پر `true` دیں۔ browser پر `mathFontEnsure(url)` سے font load کیا جا سکتا ہے، static pages کے لیے `mathHeadHtml(url)` سے header content generate کی جا سکتی ہے۔

## استعمال

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Static site generation (SSG) میں صرف formulas والی pages پر site.nt کی math.font config کے مطابق head tags inject ہوتے ہیں
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## خصوصیات

- ہر top-level expression کو الگ parse اور output کیا جاتا ہے، `<annotation encoding="application/x-tex">` میں formula کا source code محفوظ رہتا ہے
- سپر اسکرپٹ، سبسکرپٹ، کسر، جڑ، میٹرکس، `cases`، `align`، یونانی حروف اور کیلکولس آپریٹرز کی حمایت
- module import پر `18s@0.2.26/m.css` خودکار طور پر dynamic load ہوتا ہے، site `site.nt` میں `math.font` سے config override کر سکتی ہے، formulas نہ ہونے والی pages پر font اور script کا کوئی overhead نہیں

## Parameters اور Exports

- Default export `mathml(tex, block = false)`: `tex` LaTeX source code ہے، `block` true ہونے پر `display="block"` شامل کیا جاتا ہے، native MathML string return ہوتی ہے۔
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: document میں font stylesheet اور basic typography rules inject کرتا ہے، `doc` نہ ہو تو `false` return ہوتی ہے۔ پہلی injection پر `true`، موجودہ یا same content والا style ہو تو `false`۔ مختلف `css_url` دینے پر existing link address update ہو جاتی ہے۔
- `mathHeadHtml(css_url = MATH_CSS_URL)`: static page کے header کے لیے `<link data-webc-math>` اور inline `<style data-webc-math>` strings generate کرتا ہے۔
- Exported constants `MATH_CSS`، `MATH_CSS_URL` اور `MATH_FONT_FAMILY` بالترتیب basic typography rules، default font address اور font family name `m` فراہم کرتے ہیں۔
