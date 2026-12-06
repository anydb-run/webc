# Umumiy buyurtmalar paneli qidiruv komponenti

Doirakal matli shisha ko'rinishidagi qidiruv tugmasi ochiladigan saralash paneli bilan birga ishlaydi. `/` va `Cmd+K` yorqim tugma kombinatsiyalari, klaviatura orqali yuqori-past tanlash hamda mobil qurilmalarda ekrandagi klaviaturaga moslashuvchan joylashuvni qo'llab-quvvatlaydi.

## Ishlatish namunasi

```js
const unmount = Search(
  nav_right,
  () => [['Copy', "Bir bosishda nusxalash komponenti", '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrlar va eksportlar

- Standart eksport `Search(dom, listGet, pop_dom, onPick)`: qidiruv tugmasi va umumiy tugma kombinatsiyalarini ulaydi, `unmount()` funksiyasini qaytaradi.
- Nomli eksport `searchOpen(pop_dom, listGet, onPick, onClose)`: qidiruv panelini bevosita ochadi va yopish funksiyasini qaytaradi.
- `listGet`: massiv yoki `[name, brief, href?]` ro'yxatini qaytaradigan sinxron/asinxron funksiyani qo'llab-quvvatlaydi.
