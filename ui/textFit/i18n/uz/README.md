# Matn shrift o'lchamining avtomatik moslashuvi

Offscreen canvas orqali o'lchash va dinamik dasturlash asosida qatorlarni ajratish usuli yordamida, nol DOM reflow shartida konteyner kengligiga eng mos va muvozanatli shrift o'lchamini avtomatik hisoblaydi.

## Integratsiya asosiy nuqtalari

Standart eksport: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Qaytariladi: `[sync, stop]`. `prop` berilganda belgilangan CSS o'zgaruvchisiga yoziladi (masalan, `'--hero-size'`), kiritilmagan holida to'g'ridan-to'g'ri `fontSize` ga yoziladi.

Komponent montaj paytida darhol bir marta hisoblanadi va `dom/resize.js` dagi `watchLayout` dan qayta foydalanib, `ResizeObserver`, `document.fonts.ready` hamda `loadingdone` ni bir vaqtda kuzatadi; matn yoki til almashgandan soʻng `sync()` chaqirib yangilanadi. Kontent boʻsh yoki konteyner kengligi `0` boʻlsa, yangilanish oʻtkazib yuboriladi. `stop()` chaqirilsa, kuzatuv boʻshtiriladi va yozilgan inline uslublar yoki oʻzgaruvchilar tozalanyladi.

Saf algoritm kirish nuqtasi `ui/textFit/fit.js` DOM'ga bog'liq emas, alohida import qilinib test yoki build bosqichida qayta ishlash mumkin.

## Foydalanish namunalari

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Matn o'zgargach qo'lda chaqirish
sync()
// Unmount qilishda tozalash
stop()
```

## Parametrlar va qaytariladigan qiymat

- `el`: moslashuvchan shrift o'lchami talab qilinadigan matn elementi
- `min_size = 16`: minimal shrift o'lchami (px)
- `max_size = 26`: maksimal shrift o'lchami (px)
- `prop = ''`: maqsad CSS o'zgaruvchisining nomi, bo'sh bo'lsa `el.style.fontSize` ga yoziladi
- `max_lines = 4`: ruxsat etilgan maksimal qator soni
- Qaytariladi `[sync, stop]`: qo'lda qayta hisoblash funksiyasi va idempotent tozalash funksiyasi
