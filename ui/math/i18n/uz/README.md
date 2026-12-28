# math — LaTeX ni yengil tarzda native MathML ga aylantirish va zarur bo'lganda shrift yuklash

Sof JS yordamida LaTeX formulalarini native MathML formatiga kompilyatsiya qiladi. [Markdown](../../../markdown/i18n/zh/README.md) bilan birga [scan](../../../scan/i18n/zh/README.md) modulidan belgilar skanerlash, qavs juftlash va eskayp logikasidan foydalanadi, uchinchilarning parseriga bog‘liq emas.

## Integratsiya nuqtalari

Minimal chaqiruv `mathml(tex)` ichki satr formulasi uchun HTML satrini qaytaradi. Formula alohida satrda bo‘lsa, ikkinchi argument sifatida `true` o‘tkazing. Brauzer tomonida shriftni yuklash uchun `mathFontEnsure(url)`, statik sahifada esa bosh qism kontentini yaratish uchun `mathHeadHtml(url)` dan foydalanish mumkin.

## Ishlatish

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statik sayt generatsiyasi (SSG) bosh qism belgilarini faqat formula mavjud bo‘lgan sahifalarda `site.nt math.font` konfiguratsiyasiga muvofiq kiritadi
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Xususiyatlar

- Yuqori darajadagi ifodalarni birma-bir tahlil qilib chiqaradi, `<annotation encoding="application/x-tex">` ichida formulaning manba kodini saqlab qoladi
- Ost-va ustki indekslar, kasrlar, ildizlar, matritsalar, `cases`, `align`, yunon harflari va integral operatorlarni qo'llab-quvvatlaydi
- Modul import qilinganda `18s@0.2.26/m.css` avtomatik ravishda dinamik yuklanadi; sayt `site.nt` dagi `math.font` orqali konfiguratsiyani qoplashi mumkin, formulasiz sahifalarda shrift va skript yuklamasi nolga teng

## Parametrlar va eksportlar

- Standart eksport `mathml(tex, block = false)`: `tex` — LaTeX manba kodi; `block` haqiqat bo‘lsa, `display="block"` qo‘shiladi va native MathML satri qaytariladi.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: hujjatga shrift uslublar jadvali va asosiy joylashtirish qoidalarini kiritadi; `doc` ko‘rsatilmaganda `false` qaytaradi. Birinchi marta kiritilganda `true`, avvaldan mavjud yoki xuddi shunday mazmundagi uslublar bo‘lsa `false` qaytaradi. Boshqa `css_url` o‘tkazilganda mavjud havola manzili yangilanadi.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: statik sahifa bosh qismida ishlatiladigan `<link data-webc-math>` va ichki `<style data-webc-math>` satrlarini yaratadi.
- `MATH_CSS`, `MATH_CSS_URL` va `MATH_FONT_FAMILY` konstantalari eksport qilinadi; ular mos ravishda asosiy joylashtirish qoidalarini, standart shrift manzilini va `m` shrift oilasi nomini ta’minlaydi.
