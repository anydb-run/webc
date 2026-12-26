# Maqola mazmuni konturi navigatsiyasi

`Menu` va `scrollSpy` kombinatsiyasiga asoslangan o‘ng tomondagi suzuvchi kontur komponenti; maqola konteyneridan `id` belgisi bor sarlavhalarni avtomatik skanerlash, aylantirish bilan bog‘liq ajratib ko‘rsatish hamda SSG statik mazmunini bevosita gidratatsiya qilishni qo‘llab-quvvatlaydi.

## Ulashish bo‘yicha asosiy nuqtalar

Avval asosiy matnni joylashtiring, so‘ng `spyScan(article)` natijasini katalogga uzating. Maqolani almashtirganda `init(title, src)` funksiyasini chaqiring, komponent eski aylantirish kuzatuvini almashtiradi. Maxsus aylantirish konteyneridan foydalansangiz, ayni konteynerni katalogga uzating. Yechib olishda `unmount()` funksiyasini chaqiring.

## Ishlatish misoli

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR orqali avtomatik skanerlash va renderlash
const [init, unmount] = Toc(aside)
init('Katalog', spyScan(article_el))

// SSG orqali statik gidratatsiya
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrlar va eksportlar

- `Toc(dom, scroll_view = window, offset = 110)` funksiyasi `[init, unmount]` ni qaytaradi.
- `init(title, src)` funksiyasi sarlavha va katalogni sinxron ravishda yangilaydi. `src` — `[[id, label, level, el?], ...]` ko‘rinishidagi massiv bo‘lib, `spyScan` natijasiga mos keladi.
- Nomlangan eksport `tocHydrate(root, scroll_view = window, offset = 110)`: statik renderlangan `.Menu.Toc` tugunlarini boshqarib, ularni aylantirishda ajratib ko‘rsatish bilan bog‘laydi va bekor qilish funksiyasini qaytaradi
