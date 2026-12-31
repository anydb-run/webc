# Munitsariy chizish oʻlchov belgilari qoʻshma qatlami

WebGPU chizish maydoni bilan birgalikda real vaqtda raqamli oʻlchov belgilarini koʻrsatadigan vektor qoʻshma qatlam. Yuqori aniqlik ekranlarda aniq qoladi, qoʻshimcha tekstura xotirasi yoki shader tadbirlari talab qilinmaydi, oʻlchov shkalasi yashirilgach tuzilmalar avtomatik yoʻq qilinadi.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`：`host` — qoʻshma qatlamni saqlovchi konteyner; `spec_li` — `[x, y, value_units, align, prefix]` koʻrinishidagi oʻlchov belgilarini tasvirlaydigan massiv toʻplami, bunda `align` qiymati `0` (chapga tekislash), `1` (markazga tekislash), `2` (oʻngga tekislash) boʻladi, `prefix` ixtiyoriy (masalan, diametr belgisi `Ø `).
- Parametrlar `opt`：`span` (koʻrinish ramkasining tomon uzunligi, default `128`), `font_size` (SVG foydalanuvchi birliklari boʻyicha shrift oʻlchami, default `3.25`), `ink` (RGB normallashtirilgan massivi), `flip_y` (WebGPU da Y oʻqi yuqoriga musbat yoʻnalishiga moslashtirish uchun Y oʻqini teskari burish, default `true`), `count` (harakat jarayonida sonli hisoblashni aylanish rejimida olib borish, default `true`), `slide` (siljish ofseti, default `1.6`), `decimals` (kasr xonalar soni, default `2`).
- `update(prog_li, unit?, alpha?)`：har bir elementning `0..1` harakat koʻrsatkichi va real vaqtdagi proporsional faktor asosida raqamlarni va joylashuvni yangilaydi; harakat `1` ga yaqinlashganda avtomatik aniq oxirgi qiymatga moslashadi, oʻzgarish boʻlmaganda DOM yozuvini oʻtkazib yuboradi; joriy freymda yangilanish boʻlganini qaytaradi.
- Chegaraviy shartlar: birlik qoʻshma belgilari koʻrsitilmaydi, hisoblanish paytida raqamlarning titrashini oldini olish uchun kengligi bir xil raqamlar ishlatiladi; barcha belgilarning shaffofligi `0.002` dan oshmasa, `<svg>` tuzilmasi avtomatik yoʻq qilinadi; `unmount()` idempotent ravishda chaqirilishi mumkin.
