# Avtomatik joylashuvli ikonkalar menyusi

`webc add DropGrid` ni ishga tushiring. Dumaloq uchburchak tugma ikonkalar panelini ochadi; u asboblar paneli va kirish pop-uyasi uchun mos keladi. Panel konteyner kengligi, ekran bo‘shlig‘i va eng uzun yorliq asosida qator hamda ustunlar sonini tanlaydi, oxirgi qator esa markazga joylashadi. Balandlik yetishmasa, panelni aylantirish mumkin.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Ko‘proq amallar', ['Nusxalash', 'Ulashish'])
```

- `DropGrid(dom, item_li, cls?)` ikonkalarni `dom` kengligi asosida joylashtiradi. `cls` — ishga tushiruvchi tugma uslubini belgilaydi, standart qiymat — `BtnC`.
- Har bir element `[qayta ishlov, ikonka sinfi]` ko‘rinishida bo‘lib, ikonka `.CopyIcon > .Ico` orqali belgilanadi. `init(title, label_li)` tugmaning ekranni o‘qiydigan qurilmalar uchun nomini va variant matnini sinxron yangilaydi; allaqachon ochilgan panel qayta o‘lchanadi.
- Yo‘nalish kalitlari orqali qatorlar bo‘ylab yoki chap-o‘ng harakatlanish, Enter orqali amalni bajarish, Esc orqali panelni yopish va fokusni tugmaga qaytarish mumkin. Komponent joylashuv va yopilish mantiqini [DropMenu](https://webc.site/zh/ui/DropMenu) dan qayta ishlatadi. Olib tashlashdan oldin `unmount()` ni chaqiring.
- Tashqarida ayrim tugmalarni bevosita ko‘rsatish kerak bo‘lsa, [DropBar](https://webc.site/zh/ui/DropBar) dan foydalaning.
