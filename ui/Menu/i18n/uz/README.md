# Tavanli mat yon panel navigatsiya menyusi

Uzluksiz suyuq shisha uslubidagi shift va yon tomon navigatsiya paneli (tashqi soyasiz), `var(--nav-top, 68px)` orqali yuqori navigatsiya paneli bilan birga yig‘ilish/ko‘rinishni silliq muvofiqlashtirib, joylashuvni belgilaydi va ko‘rinadigan hudud balandligini cheklaydi; o‘z ichiga sarlavha ajratuvchi chiziq, ko‘p darajali ichki siljish (`.L3`) va joriy holat uchun chap tomondagi ko‘k ko‘rsatkich chizig‘ini o‘z ichiga oladi, CSR dinamik renderlash hamda SSG bosqichma-bosqich gidratlashtirishini qo‘llab-quvvatlaydi.

## Ulashish boʻyicha asosiy nuqtalar

`[label, href, active, level]` roʻyxatini yuborish orqali havolaning asl xatti-harakatini saqlab qolish mumkin. Sayt ichki navigatsiyasi kerak boʻlsa, `onPick(href, index, label)` ni yuboring; tanlangan element avval yangilanadi. Mavjud statik menyudan toʻgʻridan-toʻgʻri `menuHydrate` orqali foydalanish mumkin. Unmount qilishda mos tozalash funksiyasini chaqiring.

## Ishlatish misoli

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Hujjatlar', [
  ['Tezkor boshlash', '#start', true],
  ['Mazmun tuzilmasi', '#tree', false, 3]
])

// Bosqichma-bosqich gidratlashtirish: statik render DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrlar va eksportlar

- `Menu(dom, onPick = null, cls = '')` yon panelni joylashtiradi va `{ root, init, setActive, unmount }` ni qaytaradi. `cls` ildiz tugunining class nomiga qoʻshiladi.
- `init(title, item_li)` sarlavha va havolalar roʻyxatini sinxron ravishda yangilaydi. Har bir element `[label, href, active?, level?]` koʻrinishida boʻladi; `level` 2 dan katta boʻlsa, `.L3` kabi ichkarilash classlari ishlatiladi, koʻrsatilmaganda birinchi darajali element sifatida qayta ishlov beriladi. Sarlavha boʻsh qator boʻlsa, sarlavha paneli yashiriladi.
- `setActive(indexOrHref)` nol dan boshlanadigan indeks yoki havola manzili asosida joriy elementni yangilaydi va uni koʻrinadigan joyga aylantiradi.
- `onPick(href, index, label)` yuborilganda, havolaga bosilishidan oldin joriy element yangilanadi, asl oʻtish toʻxtatiladi va callback chaqiriladi; callback tugagach, navigatsiyani ilova belgilaydi.
- Nomlangan eksport `menuHydrate(root, onPick = null)`: oldindan renderlangan `.Menu` tugunini toʻgʻridan-toʻgʻri boshqaruvga oladi va `[setActive, unmount]` ni qaytaradi. Tugunda `.MenuList` mavjud boʻlmasa, boʻsh operatsiya funksiyasi qaytariladi.
