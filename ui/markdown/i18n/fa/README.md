# تجزیه‌گر Markdown مبتنی بر حالت‌ماشینِ بدونِ عبارت منظم

تجزیه‌گر CommonMark / GFM / Frontmatter / Math Markdown و کامپایلر HTML، پیاده‌سازی‌شده با حالت‌ماشینِ خالصِ JS؛ کد اصلی تجزیه‌گر فاقد هرگونه عبارت منظم است، فیلتر امنیتی HTML هم‌ریختِ داخلی دارد و برای رندر فرمول‌ها، بسته به نیاز، ماژول `ui/math` را به‌صورت پویا وارد می‌کند.

## نحوه استفاده

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// رندر ناهمگام: تنها در صورت تشخیص فرمول‌های ریاضی، ui/math و فونت‌های WOFF2 به‌صورت پویا بارگذاری می‌شوند
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// تجزیه و رندر همگام
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## قابلیت‌ها

- حالت‌ماشینِ خالصِ کاراکتری و بدونِ عبارت منظم، سازگار با مرورگرها، Node و Bun
- پشتیبانی از Frontmatter، جدول‌های GFM، چک‌باکس‌های وظیفه، بلوک‌های ارجاع GitHub Alert و فهرست مطالبِ نقاطِ اتصالِ عنوان (TOC)
- فیلتر XSS مبتنی بر حالت‌ماشینِ هم‌ریختِ داخلی (مسدود کردن `javascript:`، `vbscript:`، `data:` غیرتصویری و تگ‌ها/رویدادهای خطرناک)
- تشخیص خودکار تفاوت میان قیمت `$100` و فرمول‌های درون‌خطی `$E=mc^2$` / `$$...$$` و وارد کردن پویای `../math/_.js` بسته به نیاز
