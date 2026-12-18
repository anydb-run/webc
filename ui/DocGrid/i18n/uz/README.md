# Respuktiv hujjat va sahifa moslashgan maket asosi

Faqat uslubga asoslangan respuktiv panjara tizimi, `Lg` maket tokenlaridan foydalanib `.PageW` maksimal kenglikka moslashgan tashqi doira, uch ustunli hujjat (`.DocGrid`) va ikki ustunli namoyish (`.Col2`) joylashish me'yorlarini taqdim etadi.

## Ishlatish misollari

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Uslub sinflari haqida izoh

- `.PageW`：`--w-max` (standart bo‘yicha `1360px`) va `--pad-x` qiymatlaridan qayta foydalanadi hamda `.Nav` bilan chap-o‘ng tomonlarda piksel darajasida mos ravishda tekislanadi (yon panel va boshqa elementlar uchun endi manfiy tashqi masofa orqali kompensatsiya qilish shart emas)
- `.DocGrid`: uch ustun `.PageW` kengligini to'liq egallaydi (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); tor ekranlarda o'ng tomondagi `.Toc` avtomatik yopilib, maket bitta ustunga qaytariladi
- `.DocGrid.NoSide`: chap tomonda navigatsiya bo'lmaganda ikki ustunli layout
- `.DocGrid.NoToc`: o'ng tomonda TOC bo'lmasa, o'ng ustun bo'shatiladi va asosiy matn qismi qolgan kenglikdan foydalanish mumkin (`.WideSide`, `.NoSide` bilan birgalikda qo'llash qo'llab-quvvatlanadi)
- `.DocGrid.WideSide`: chap ustunni kengaytiradi (`--w-side-wide`, vaqt chizig'i kartochkalari jadvali uchun mos), `860px` dan past ekranlarda bitta ustunga qaytariladi
- `.Col2`: teng enigdagi ikki ustunli konteyner (`.Col` farzand ustunlari bilan birga ishlatiladi), `900px` dan pastda bir ustunli layoutga qaytadi
