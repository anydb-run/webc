# Umumiy buyurtmalar paneli qidiruv komponenti

Doyraki matlas qidiruv tugmasi pop-up saralash paneli bilan birgalikda ishlaydi; `/` va `Cmd+K` klaviatura qisqartmalarini qoʻllab-quvvatlaydi, til almashtirilganda qidiruv maʼlumotlar manbasini sahifani yangilamasdan avtomatik yangilaydi, klaviaturada yuqoriga-pastga tanlashni hamda mobil qurilmalarda virtual klaviaturaga moslashuvchan joylashuvni taʼminlaydi.

## Ishlatish namunasi

```js
// Birinchi usul: (lang) => roʻyxat yuklagichni oʻtkazish, til almashtirilganda maʼlumotlar sahifani yangilamasdan avtomatik yangilanadi
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Ikkinchi usul: $i18n bilan birgalikda eng so'nggi yuklash funksiyasini faol ravishda yuborish (panel ochiq bo'lgan paytda darhol kuchga kiradi)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrlar va eksportlar

- Standart eksport `Search(dom, source, pop_dom, onPick)`: qidirish tugmasi va umumiy tezkor tugmalarni ulaydi, `[setList, unmount]` qaytaradi, `setList(nextSource)` ham yuklash funksiyasini qabul qiladi
- Nomli eksport `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: qidirish panelini bevosita ochadi va yopish funksiyasini qaytaradi
- `source(lang)`: `[name, brief, href?]` ro'yxatini yoki Promise'ni qaytaradigan yuklash funksiyasi, til almashtirilganda avtomatik ravishda qayta chaqiriladi
