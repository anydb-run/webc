# Yillar bo'yicha guruhlangan sana kartalari vaqt chizig'i navigatsiyasi

Blog maqolalari ro'yxati va versiya jurnallari uchun ekranga yopishadigan yillik vaqt chizig'i navigatsiyasi. Stol kompyuterda tashqi soyasiz suyuq shisha kartalar va `3px double` tanlangan holat ramkasi ko'rsatiladi; mobil qurilmalarda (`<= 860px`) u avtomatik ravishda gorizontal yopishuvchi sirpanma relsga qisqartiriladi va `Side` to'liq arxiv tortmasi bilan birgalikda ishlatiladi. CSR renderlash va SSG statik gidratsiyani qo'llab-quvvatlaydi.

## Ishlatish misoli

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Dvigatel chiqarilishi', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Bosqichma-bosqich gidratsiya qilinadigan statik DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrlar va eksportlar

- Standart eksport `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ni qaytaradi
- Ismli eksport `timelineHydrate(root, pop_dom, onPick)`: mobil qurilmada markaziy ajralib turadigan kartani joylaydi va arxiv tortmasini ishga tushiruvchi tugmaga ulaydi, uzish funksiyasini qaytaradi
