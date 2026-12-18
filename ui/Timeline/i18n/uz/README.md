# Yillar bo'yicha guruhlangan sana kartalari vaqt chizig'i navigatsiyasi

Blog maqolalari ro'yxati va versiya jurnallari uchun yillarga bo'lingan sana kartalari ro'yxati; desktopda qo'shilib turadigan yon panel ko'rinishi, tor ekranda (`<= 860px`) sahifa kengligidagi oddiy ro'yxatga aylanadi, CSR renderlangan va SSG statik gidratsiyani qo'llab-quvvatlaydi.

## Ishlatish misoli

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Dvigatel chiqarilishi', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Statik DOM uchun bosqichma-bosqich gidratsiya (mount qilingan teglar tushirma filtri)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrlar va eksportlar

- Standart eksport `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ni qaytaradi
- Nomli eksport `timelineHydrate(root)`: SSR tomonidan to'g'ridan-to'g'ri chiqarilgan `.TagFilter` tushirmasini `ui/TagFilter` ga gidratsiya qiladi, kartochkani `data-tag` asosida mos kelmagan kartochkalar va bo'sh yillarni yashiradi, unmount funksiyasini qaytaradi
