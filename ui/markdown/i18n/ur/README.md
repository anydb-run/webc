# مارک ڈاؤن زیرو ریگولر اسٹیٹ مشین مارک ڈاؤن پارسر

خالص JS اسٹیٹ مشین پر مبنی CommonMark / GFM / Frontmatter / Math مارک ڈاؤن پارسنگ اور HTML کمپائلر؛ مرکزی پارسنگ کوڈ میں کوئی ریگولر ایکسپریشن استعمال نہیں ہوتا، اندرونی طور پر آئسومارفک HTML سیفٹی فلٹرنگ شامل ہے اور ضرورت پڑنے پر `ui/math` کو ڈائنامک امپورٹ کرکے فارمولے رینڈر کیے جاتے ہیں۔

## استعمال

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// ایسنک رینڈرنگ: ریاضیاتی فارمولے ملنے پر ہی ui/math اور WOFF2 فونٹس ڈائنامک لوڈ ہوتے ہیں
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// سنکرونس پارسنگ اور رینڈرنگ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## خصوصیات

- زیرو ریگولر، خالص کرداروں پر مبنی اسٹیٹ مشین؛ براؤزرز، Node اور Bun کے ساتھ مطابقت
- Frontmatter، GFM ٹیبلز، ٹاسک چیک باکسز، GitHub Alert بلوک کوائٹس، ٹائٹل اینکرز اور TOC کی حمایت
- اندرونی آئسومارفک اسٹیٹ مشین XSS فلٹرنگ (`javascript:`، `vbscript:`، غیر تصویری `data:` اور خطرناک ٹیگز/ایونٹس کو بلاک کرتی ہے)
- قیمت `$100` اور ان لائن فارمولوں `$E=mc^2$` / `$$...$$` میں خودکار امتیاز؛ ضرورت پڑنے پر `../math/_.js` کو ڈائنامک امپورٹ کرتا ہے
