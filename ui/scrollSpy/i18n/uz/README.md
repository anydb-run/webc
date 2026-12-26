# O‘tiladigan yanchma nuqtalarni ajratib ko‘rsatishni kuzatish

Yengil, sof JS asosidagi o‘tilish kuzatuvchisi — viewport yoki o‘tiladigan konteyner ichida hozir o‘qilayotgan sarlavha indeksini real vaqt rejimida hisoblab, yon panel mazmunining avtomatik ajratib ko‘rsatilishini boshqaradi; shuningdek, sarlavhalarni avtomatik skanerlash `spyScan` vositasini ham taqdim etadi.

## Ulash nuqtalari

O‘qish tartibida joylashtirilgan sarlavha tugunlari va `onActive(index, el)` o‘tkaziladi. Bog‘lash paytida joriy element darhol sinxronlanadi, keyinchalik qayta chaqiruv faqat faol element o‘zgarganda bajariladi. Asosiy matn qayta yaratilgach, avvalgi tinglovchilar bekor qilinadi, so‘ng yangi sarlavhalar ro‘yxati asosida bog‘lash qayta o‘rnatiladi.

## Ishlatish misoli

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrlar va eksportlar

- Standart eksport `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` elementlar massiv sifatida o‘zgarmas, `scroll_view` skroll voqeasini kuzatadi, mos element indeksi o‘zgarganda `onActive(idx, el)` funksiyasini chaqiradi, tozalash funksiyasi `unmount()` ni qaytaradi
- Nomlangan eksport `spyScan(container, sel = 'h2[id], h3[id]')`: konteyner ichidagi `id` atributiga ega sarlavha elementlarini skanerlaydi va `[[id, text, level, el], ...]` formatidagi ro‘yxatni qaytaradi
