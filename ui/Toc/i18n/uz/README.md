# Maqola mazmuni konturi navigatsiyasi

`Menu` va `scrollSpy` kombinatsiyasiga asoslangan o‘ng tomondagi suzuvchi kontur komponenti; maqola konteyneridan `id` belgisi bor sarlavhalarni avtomatik skanerlash, aylantirish bilan bog‘liq ajratib ko‘rsatish hamda SSG statik mazmunini bevosita gidratatsiya qilishni qo‘llab-quvvatlaydi.

## Ishlatish misoli

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR orqali avtomatik skanerlash va renderlash
const [setSource, setTitle, unmount] = Toc(aside, 'Mazmun', article_el)

// SSG orqali statik gidratatsiya
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrlar va eksportlar

- Standart eksport `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` konteyner elementini yoki `[[label, id, level], ...]` formatini qo‘llab-quvvatlaydi, `[setSource, setTitle, unmount]` ni qaytaradi
- Nomlangan eksport `tocHydrate(root, scroll_view = window, offset = 110)`: statik renderlangan `.Menu.Toc` tugunlarini boshqarib, ularni aylantirishda ajratib ko‘rsatish bilan bog‘laydi va bekor qilish funksiyasini qaytaradi
