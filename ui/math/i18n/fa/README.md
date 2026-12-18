# math تبدیل سبک LaTeX به MathML بومی و بارگذاری فونت به‌اندازه

تجزیه‌گر فرمول‌های ریاضی LaTeX و کامپایلر MathML بومی با JS خالص و بدون وابستگی؛ دارای فونت Latin Modern Math WOFF2 میزبانی‌شده و ابزار تزریق فونت به‌اندازه.

## نحوه استفاده

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// تزریق @font-face و سبک‌های چینش در سمت کاربر به‌اندازه
mathFontEnsure()

// در تولید سایت ایستا (SSG)، تنها در صفحات دارای فرمول برچسب‌های سرصفحه تزریق می‌شوند
const head_tags = mathHeadHtml('/font/math.woff2')
```

## قابلیت‌ها

- خروجی کامپایل لغوی و AST شامل `<math>`، `semantics` و `<annotation encoding="application/x-tex">` بومی است
- پشتیبانی از علامت‌های بالایی و پایینی، کسر، ریشه، ماتریس، `cases`، `align`، حروف یونانی و عملگرهای حسابان
- فونت میزبانی‌شده `font/math.woff2` (Latin Modern Math) همراه با بارگذاری پویا به‌اندازه از طریق `ui/markdown`؛ صفحات بدون فرمول هیچ هزینه‌ای برای فونت و اسکریپت ندارند
