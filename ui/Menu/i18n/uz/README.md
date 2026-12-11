# Tavanli mat yon panel navigatsiya menyusi

Uzluksiz suyuq shisha uslubidagi shift va yon tomon navigatsiya paneli (tashqi soyasiz), `var(--nav-top, 68px)` orqali yuqori navigatsiya paneli bilan birga yig‘ilish/ko‘rinishni silliq muvofiqlashtirib, joylashuvni belgilaydi va ko‘rinadigan hudud balandligini cheklaydi; o‘z ichiga sarlavha ajratuvchi chiziq, ko‘p darajali ichki siljish (`.L3`) va joriy holat uchun chap tomondagi ko‘k ko‘rsatkich chizig‘ini o‘z ichiga oladi, CSR dinamik renderlash hamda SSG bosqichma-bosqich gidratlashtirishini qo‘llab-quvvatlaydi.

## Ishlatish misoli

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Hujjatlar',
  [
    ['Tezkor boshlash', '#start', true],
    ['Mazmun tuzilmasi', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Bosqichma-bosqich gidratlashtirish: statik render DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrlar va eksportlar

- Standart eksport `Menu(dom, title, item_li, onPick)`: elementlar `[label, href, active, level]` shaklida beriladi; qaytariladigan qiymat `{ setItems, setActive, setTitle, unmount }`
- Nomlangan eksport `menuHydrate(root, onPick)`: oldindan renderlangan `.Menu` tugunini bevosita o'ziga oladi; qaytariladigan qiymat `[setActive, unmount]`
