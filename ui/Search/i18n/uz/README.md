# Umumiy buyurtmalar paneli qidiruv komponenti

Doyraki matlas qidiruv tugmasi pop-up saralash paneli bilan birgalikda ishlaydi; `/` va `Cmd+K` klaviatura qisqartmalarini qoʻllab-quvvatlaydi, til almashtirilganda qidiruv maʼlumotlar manbasini sahifani yangilamasdan avtomatik yangilaydi, klaviaturada yuqoriga-pastga tanlashni hamda mobil qurilmalarda virtual klaviaturaga moslashuvchan joylashuvni taʼminlaydi.

## Ulashish bo‘yicha asosiy jihatlar

Panelni oching — darhol kiriting. Komponent qidiruv ro‘yxati moduli va ma’lumotlarni bir vaqtning o‘zida yuklaydi; kutish paytida `Load` ko‘rsatiladi, muvaffaqiyatsizlik bo‘lsa qayta urinish mumkin. Natijani tanlaganda `onPick(item)` to‘liq yozuvni oladi, navigatsiya usulini ilova belgilaydi. Panelni bir martalik ochish kerak bo‘lsa `searchOpen` ni chaqiring va u qaytargan yopish funksiyasini saqlab qo‘ying.

## Ishlatish namunasi

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Agar ma’lumotlar komponent lug‘atidan kelsa, lug‘at qaytish funksiyasining o‘zida to‘g‘ridan-to‘g‘ri tashkil etish mumkin. Til o‘zgarganda `init` ni qayta chaqiring: ochiq panel natijalarni yangi ro‘yxat bilan yangilaydi, qidiruv so‘zini saqlab qoladi.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Betni yopishda avval `un_i18n()` ni chaqirib tashqi obunalarni bekor qiling, so‘ng `unmount()` ni chaqirib panelni yoping va tugma kombinatsiyasini ozod eting.

## Parametrlar va eksportlar

- `Search(dom, pop_dom, onPick?)` ni chaqirib qidiruv tugmasi va tugma kombinatsiyasini ulang; u `[init, unmount]` ni qaytaradi. Yuklash funksiyasini sozlash yoki almashtirish uchun `init(sourceGet)` dan foydalaning.
- Nomlangan eksport `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`：qidiruv panelini bevosita ochadi va yopish funksiyasini qaytaradi
- `sourceGet(lang, signal)` til kodini va ixtiyoriy bekor qilish signalini qabul qilib, yozuvlar massivini yoki shu massivga yechiladigan Promise’ni qaytaradi. Har bir yozuv `[name, brief, href?]` ko‘rinishida: mos ravishda nom, qisqacha tavsif va ixtiyoriy havola. Natija bo‘lmasa `[]` qaytariladi. Til almashtirilganda, ma’lumot manbai o‘zgartirilganda yoki panel yopilganda eski signal bekor qilinadi, kechikkan natijalar yangi ro‘yxatni qoplamaydi.
- `onPick(item)` tanlangan to‘liq yozuvni qabul qiladi, qiymat qaytarish shart emas. Komponent uni chaqirgan zahoti panel yopiladi.
