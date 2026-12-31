# NavMenu — responsiv yuqori navigatsiya menyusi

Desktop versiyasida o‘zaro mustaqil shisha kapsula shaklidagi navigatsiya havolalari gorizontal tarzda joylashtiriladi (`Btn` ning `.BtnP` klassidan qayta foydalaniladi; u o‘ng tomondagi `.BtnC` bilan bir xil balandlik va tuzilishga ega, hozirgi tanlangan element esa `.A` orqali ichkariga botiq soyasi bilan belgilanadi). Ko‘rish maydoni kengligi `<= 700px` bo‘lsa, avtomatik ravishda dumaloq hamburger tugmasiga yig‘iladi. Birinchi bosishda `ui/Side` yon panel navigatsiyasi zarur bo‘lganda yuklanadi; shuningdek, asta-sekin gidratatsiya qilingan statik renderdagi HTML `<a>` havolalar ro‘yxatini ham qo‘llab-quvvatlaydi.

## Integratsiya nuqtalari

`NavMenu(dom, pop_dom?, onPick?)` orqali komponentni ulang; u `[init, setActive, unmount]` qaytaradi. `init(items, active?)` yordamida havolalar ro‘yxati va hozirgi sahifani bir vaqtning o‘zida sozlang; har bir element uchun faqat `[label, href]` yetarli. Hozirgi sahifa sifatida havola manzilini yoki 0 dan boshlanadigan indeksni uzatish mumkin; ko‘rsatilmasa, oldingi tanlov saqlanib qoladi. Faqat hozirgi sahifani almashtirish uchun `setActive(key)` dan foydalaning.

Desktop navigatsiyasi va mobil panel bir xil opsional `onPick(href, index, label)` dan foydalanadi; qaytish qiymati talab etilmaydi. Qaytarilgan funksiya uzatilganda, o‘tishni ilova o‘zi boshqaradi. Statik navigatsiya uchun `navMenuHydrate` orqali mavjud havolalarni bog‘lang, o‘chirishda esa qaytarilgan tozalash funksiyasini chaqiring.

## Qo‘llash

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Mijoz tomonda ishlov berish
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Bosh sahifa', '/zh/'],
  ['Hujjatlar', '/zh/doc/dev'],
  ['Komponentlar', '/zh/ui/']
], '/zh/')

// SSG statik HTML’ni progressiv gidratatsiya orqali ishlov berish (SEO uchun bevosita chiqariladigan <a> belgilarini saqlash)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Xususiyatlar

- Desktopdagi `.NavList > .NavLink.BtnP` va mobil yanchmadagi `.NavDrawer > .NavLink` bir xil holatni qoʻllaydi
- Desktopdagi havola uslubi toʻliq `.BtnP` dan olinadi; qoʻshimcha tashqi ramka yoʻq, chap chekka sahifa mazmunining `.PageW` chizigʻi bilan bir chiziqda joylashadi, shuning uchun manfiy tashqi margin bilan kompensatsiya talab etilmaydi
- SSG orqali oldindan ishlab chiqarilgan bevosita chiqarishni va veb-mijoz tomonida ishlov berishni qo‘llab-quvvatlaydi

## Parametrlar va eksportlar

- Standart eksport — `NavMenu(dom, pop_dom = null, onPick = null)`; u `[init, setActive, unmount]` qaytaradi. `pop_dom` — mobil panel ulanadigan konteyner; ko‘rsatilmasa, menyuning ildiz tugunidan foydalaniladi.
- `init(items, active = oldingi tanlov)` havolalar ro‘yxati va hozirgi elementni sozlaydi. Har bir element `[label, href]` shaklida bo‘ladi; `active` sifatida havola manzili yoki 0 dan boshlanadigan indeksni uzatish mumkin.
- `setActive(indexOrHref)` hozirgi elementni yangilaydi va mobil panelni yopadi. `onPick(href, index, label)` desktop yoki mobil panel elementlari bosilganda ishga tushadi; bu paytda hozirgi element avvaldan yangilanadi va tabiiy o‘tish to‘xtatiladi.
- Nomlangan eksport — `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: u oldindan renderlangan `.NavMenu`ni boshqarishga oladi; `pop_dom` standartda sahifaning ildiz tuguni hisoblanadi va o‘chirish funksiyasini qaytaradi. Tugma yoki ro‘yxat mavjud bo‘lmasa, bo‘sh amal funksiyasi qaytariladi.
