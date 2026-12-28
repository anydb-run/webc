# مارک ڈاؤن زیرو ریگولر اسٹیٹ مشین مارک ڈاؤن پارسر

خالص JS اسٹیٹ مشین پر مبنی CommonMark / GFM / Frontmatter / Math مارک ڈاؤن پارسنگ اور HTML کمپائلر؛ مرکزی پارسنگ کوڈ میں کوئی ریگولر ایکسپریشن استعمال نہیں ہوتا، اندرونی طور پر آئسومارفک HTML سیفٹی فلٹرنگ شامل ہے اور ضرورت پڑنے پر `ui/math` کو ڈائنامک امپورٹ کرکے فارمولے رینڈر کیے جاتے ہیں۔

## استعمال

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` اور `toHtml(md_text, opt)` رینڈرنگ کے اختیارات مشترک استعمال کرتے ہیں۔ ہر بار `mdOptions()` کال کرنے سے ایک الگ انسٹنس بنتا ہے۔

- `setBreaks`، `setStripH1`، `setHeadingIds` اور `setExtBlank` بالترتیب لائن بریک، پہلے درجے کی سرخیوں کو ہٹانا، سرخیوں کے ID بنانا اور بیرونی لنکس کو نئی ونڈو میں کھولنا کنٹرول کرتے ہیں۔
- `setPrefix(href_prefix, src_prefix = '')` ایک ہی کال میں لنکس اور وسائل کے پریفکس مقرر کرتا ہے؛ اگر وسائل کا پریفکس خالی ہو تو لنکس کا پریفکس دوبارہ استعمال ہو جاتا ہے۔
- `setHrefResolve(resolve)` لنکس کی کسٹم ریزولوشن فنکشن مقرر کرتا ہے؛ سگنیچر `resolve(raw, is_img)` ہے، جہاں `is_img` تصویر کے ایڈریس کو پہچاننے کے لیے ہے۔ اگر غیر خالی اسٹرنگ واپس آئے تو اسے ترجیح دی جاتی ہے، اور اگر خالی واپس آئے تو پریفکس جوڑنے پر واپس آتا ہے۔
- `setMathRender(render)` مساوات کی رینڈرنگ فنکشن داخل کرتا ہے؛ سگنیچر `render(tex, display)` ہے، `display` سچا ہو تو بلاک لیول مساوات رینڈر کی جاتی ہے۔ اگر شامل نہ کیا جائے تو ڈیفالٹ MathML واپس آتا ہے۔
- `setMathFont(url)` ایسینکرونس رینڈرنگ کے دوران لوڈ کی جانے والی فونٹ اسٹائل شیٹ کا پتہ مقرر کرتا ہے؛ خالی اسٹرنگ لوڈنگ بند کر دیتی ہے۔
- `parse(md_text = '')` بلاک لیول AST، `meta` اور `has_math` واپس کرتا ہے۔ `mdBrief(md_text = '')` `[title, body, meta]` واپس کرتا ہے۔ `render(md_text = '', opt?)` اور `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` واپس کرتے ہیں۔

## خصوصیات

- زیرو ریگولر، خالص کرداروں پر مبنی اسٹیٹ مشین؛ براؤزرز، Node اور Bun کے ساتھ مطابقت
- یہ Frontmatter (صرف `tag`، `date`، `author`، `publish` کو پہچانتا ہے، یہ سب اختیاری ہیں؛ `tag` میں `#a #b` یا فہرست کی شکل دونوں قابلِ قبول ہیں؛ `publish: false` والے صفحات ڈیولپمنٹ موڈ میں ڈرافٹ کے طور پر پیش منظر ہوتے ہیں اور پبلش بلڈ میں نظر انداز کیے جاتے ہیں؛ عنوان کے لیے صرف پہلا H1 لیا جاتا ہے)، GFM جدول، ٹاسک چیک باکس، GitHub Alert اقتباس بلاک اور عنوان اینکر TOC کو سپورٹ کرتا ہے
- اندرونی آئسومارفک اسٹیٹ مشین XSS فلٹرنگ (`javascript:`، `vbscript:`، غیر تصویری `data:` اور خطرناک ٹیگز/ایونٹس کو بلاک کرتی ہے)
- قیمت `$100` اور ان لائن فارمولوں `$E=mc^2$` / `$$...$$` میں خودکار امتیاز؛ ضرورت پڑنے پر `../math/_.js` کو ڈائنامک امپورٹ کرتا ہے
