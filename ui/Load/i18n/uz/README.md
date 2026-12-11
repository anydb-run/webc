# Sof CSS yuklanish animatsiyasi

`Lg` dizayn tokenlari asosida yaratilgan, faqat uslublarga asoslangan yengil halqasimon yuklanish animatsiyasi komponenti bo‘lib, standart ravishda nozik neytral kulrang shkala tonlaridan foydalanadi (`--c-load` orqali qayta yozish mumkin), kamaytirilgan animatsiya sozlamalariga avtomatik moslashadi va hech qanday JS runtime eksportiga ega emas.

## Foydalanish misoli

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Uslub sinflari tavsifi

- `.Load`: standart `24x24px` halqasimon yuklanish indikatori
- `.Load.Sm`: ixcham `16x16px` qator ichi yoki tugma o‘lchamidagi indikator
- `.Load.Big`: `36x36px` ko‘zga tashlanadigan yuklanish indikatori
- `.LoadBox`: markazga joylashtirilgan joy egallovchi konteyner (standart minimal balandligi `120px`), odatda asinxron kontent o‘rnatilishidan oldin joy egallash uchun ishlatiladi
