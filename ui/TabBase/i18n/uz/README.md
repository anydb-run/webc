# Ko‘rinishini o‘zgartirish mumkin bo‘lgan yorliq navigatsiyasi

[Tab](https://webc.site/zh/ui/Tab) va [TabLine](https://webc.site/zh/ui/TabLine) tanlangan holat hamda klaviatura boshqaruvi uchun bir xil tizimdan foydalanadi. Faqat yorliq navigatsiya kerak bo‘lsa, to‘g‘ridan-to‘g‘ri ishlatish mumkin.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Kun'], ['week', 'Hafta']],
  'day',
  (value, keyboard) => show(value)
)
```

- Har bir element navbatma-navbat qiymat, yorliq va ixtiyoriy `render(button, label)` dan iborat. Rasterlash callbacki tozalash funksiyasini qaytarishi mumkin.
- Chap va o‘ng yo‘nalish tugmalari orqali aylanib almashtiriladi, `Home` va `End` esa mos ravishda boshlang‘ich va oxirgi elementni tanlaydi. Yorliq tugmalari `.TabBtn` sinfidan foydalanadi, tanlangan holatda esa `.A` qo‘shiladi.
- `setVal(value, false)` orqali almashtirish to‘rtinchi parametr `onChange(value, keyboard)` ni ishga tushirmaydi. Beshinchi parametr `onSelect(value, index, previous)` tashqi ko‘rinishni sinxronlashtirish uchun ishlatiladi; u dastlabki sozlashda va sukut bo‘yicha almashtirishda ham bajariladi. Dastlabki chaqiruvda oldingi element indeksi -1 bo‘ladi.
- `setLabels(labels)` yordamida yorliqlarni joyida yangilang, yechib olishda esa `unmount()` ni chaqiring.

## Parametrlar va eksportlar

- `TabBase(dom, item_li, active_val, onChange, onSelect)` quyidagilarni qaytaradi: `{ nav, setVal, setLabels, unmount }`. `item_li` dagi har bir element `[value, label = '', render?]` ko‘rinishida bo‘ladi; `render(button, label)` tozalash funksiyasini qaytarishi mumkin. `active_val` mavjud bo‘lmasa, birinchi element tanlanadi.
- `onChange(value, keyboard)` foydalanuvchi almashtirganida ishga tushadi, `keyboard` esa almashtirish klaviatura orqali amalga oshirilganini bildiradi. `onSelect(value, index, previous)` dastlabki sozlash, foydalanuvchi almashtirishi va sukut bo‘yicha almashtirishdan keyin ishga tushadi; dastlabki sozlashda oldingi element indeksi -1 bo‘ladi.
- `setVal(value, notify = true, keyboard = false)` tanlangan qiymatni yangilaydi; `notify` noto‘g‘ri bo‘lsa, `onChange` chaqirilmaydi. `setLabels(label_li)` indeks bo‘yicha yorliq matnini yangilaydi, ko‘rsatilmagan elementlar avvalgi holatida qoladi.
