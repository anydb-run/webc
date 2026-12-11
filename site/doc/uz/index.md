# WebC

Minimal funksional veb-komponentlar, ish vaqtida xarajat bo‘lmagan kompilyatsiya paytidagi ko‘p tillilik hamda statik HTML + dinamik o‘zaro aloqasiz orollar tarmog‘i dvigateli.

## Asosiy dizayn

- Ish vaqtida frameworkga bog‘lanish yo‘q: komponentlar faqat sof funksiyalarni `(dom, ...args) => unmount` eksport qiladi va nozik darajadagi `$` primitivlari orqali tabiiy DOMni bevosita boshqaradi
- Kompilyatsiya paytidagi `$i18n` makrosi: qurilish bosqichida ko‘p tilli matnlar to‘g‘ridan-to‘g‘ri raqamli joylarga va yopiq havolalar xarajatidan xoli, ehtiyoj bo‘yicha bo‘lingan til paketlariga kompilyatsiya qilinadi
- Qaramliklarsiz taqsimot zanjiri: `webc dl` va `webc pub` npm o‘rnatishni talab qilmaydigan, brauzer orqali ESM URL sifatida bevosita import qilish yoki mahalliy ko‘chirib olib ishlatish mumkin bo‘lgan komponent manba kodlarini yaratadi
- Statiklik ustunlikli, dinamik o‘zaro aloqasiz orollar (SSG + Islands): asosiy hujjatlar, navigatsiya, komponentlar katalogi va MathML formulalari qurilish paytida to‘liq semantik HTML sifatida chiqariladi; qidiruv, tilni almashtirish, kodni nusxalash va komponentlar sandboxi esa yengil o‘zaro aloqasiz orollar orqali bosqichma-bosqich kengaytiriladi

> [!TIP]
> Terminalda `bun dev` komandasini ishga tushirish orqali `http://127.0.0.1:3000` manzilida ushbu saytni real vaqt rejimida oldindan ko‘rish mumkin; `.md`, `.pug` va `.nt` fayllarining issiq yangilanishi qo‘llab-quvvatlanadi.

## Tez boshlash

```sh
bun dev
bun site --ext .html --preview
```
