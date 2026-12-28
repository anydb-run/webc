# markdown nol regulyar ifodali holatlar mashinasi Markdown tahlilchisi

Sof JS holatlar mashinasiga asoslangan CommonMark / GFM / Frontmatter / Math Markdown tahlilchisi va HTML kompilyatori. Asosiy tahlil kodida nol regulyar ifoda mavjud, ichki izomorfik HTML xavfsizlik filtri to'la integratsiya qilingan va formulalarni ko'rsatish uchun `ui/math` zarur bo'lganda dinamik ravishda import qilinadi.

## Ishlatish

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` va `toHtml(md_text, opt)` bir xil renderlash parametrlaridan foydalanadi. Har safar `mdOptions()` chaqirilganda mustaqil instans yaratiladi.

- `setBreaks`, `setStripH1`, `setHeadingIds` va `setExtBlank` mos ravishda satr almashish, birinchi darajali sarlavhalarni olib tashlash, sarlavha IDlarini yaratish va tashqi havolalarni yangi oynada ochishni boshqaradi.
- `setPrefix(href_prefix, src_prefix = '')` havola va resurs prefikslarini bir martada sozlaydi; resurs prefiksi bo'sh bo'lsa, havola prefiksi qayta ishlatiladi.
- `setHrefResolve(resolve)` o'ziga xos havola yechish funksiyasini sozlaydi; imzosi `resolve(raw, is_img)` bo'lib, `is_img` rasm manzillarini ajratib turadi. Bo'sh bo'lmagan qaytish qiymati ustunlikli ravishda ishlatiladi, bo'sh qiymat qaytarilsa esa prefiks bilan biriktirish usuliga qaytiladi.
- `setMathRender(render)` formula renderlash funksiyasini kiritadi; imzosi `render(tex, display)` bo'lib, `display` haqiqat bo'lsa, blok darajasidagi formula renderlanadi. U bundan qaytarilganda standart MathML qaytariladi.
- `setMathFont(url)` asinxron renderlashda yuklanadigan shrift uslublarini belgilaydi; bo'sh satr yuklashni o'chiradi.
- `parse(md_text = '')` blok darajasidagi AST, `meta` va `has_math`ni qaytaradi. `mdBrief(md_text = '')` `[title, body, meta]`ni qaytaradi. `render(md_text = '', opt?)` va `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }`ni qaytaradi.

## Xususiyatlar

- Nol regulyar ifodali sof belgilarga asoslangan holatlar mashinasi; brauzerlar, Node va Bun bilan mos
- Qoʻllab-quvvatlash: Frontmatter (faqat `tag`, `date`, `author`, `publish` tan olinadi, barchasi ixtiyoriy; `tag` uchun `#a #b` yoki roʻyxat usuli qoʻllanilishi mumkin; `publish: false` belgilangan sahifalar ishlab chiqish rejimida chizma sifatida koʻrsatiladi, nashr qurilishida oʻtkazib yuboriladi; sarlavha faqat birinchi H1 dan olinadi), GFM jadvallari, vazifa tasdiqlash belgilari, GitHub Alert iqtibo bloklari, sarlavha ankirlari TOC
- Ichki izomorfik holatlar mashinasi XSS filtri (`javascript:`, `vbscript:`, rasm bo'lmagan `data:` ulanishlari hamda xavfli teglar va voqealarni to'sadi)
- Narx `$100` ni ichki formulalardan `$E=mc^2$` / `$$...$$` avtomatik ajratib oladi; `../math/_.js` zarur bo'lganda dinamik ravishda import qilinadi
