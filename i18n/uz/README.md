# webc

Minimalistik, freymerksiz funksional veb komponentlar tizimi va qurilish vositalar zanjiri.

Har bir komponent mustaqil katalogda manba kodi, uslublar, ko'p tilli so'zlar va ko'rish kirish nuqtasi sifatida saqlanadi; qurilish bosqichida npm bog'liqliksiz, to'g'ridan-to'ri yuklab olib o'zgartirish yoki onlayn URL orqali `import` qilish mumkin bo'lgan nativ ESM mahsulotlarni chiqarish qo'llab-quvvatlanadi.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) asosida kompilyatsiya davrida `$i18n` chaqiruvlari pozitsiya indeksi bo'yicha til paketidan o'qishga qayta yoziladi, til almashtirilganda interfeys matni joyida yangilanadi va sahifani qayta yuklash shart emas.

Rivojlantirish davrida so'zlar komponentlar bo'yicha talabga qarab yuklanadi va issiq yangilash qo'llab-quvvatlanadi; mustaqil nashr paketlari va komponent demo'lar mos til paketlarini komponentlar bo'yicha talabga qarab kechikib yuklaydi; butun sayt asosiy matni tillar bo'yicha kontent hash fayllariga birlashtiriladi, kerak bo'lsa ob'ekt saqlash xizmatiga yuklab yoki mahalliy katalogga yozilishi mumkin.

## Rivojlantirish qo'llanmasi

- [Komponentlar rivojlantirish jarayoni](./dev.md): to'rt qatlamli qayta ishlatish arxitekturasi, scaffold yaratish, mantiq yozish va qabul qilish jarayoni
- [Uslublar va naqovsiz dizayn me'yorlari](./styl.md): `Lg`/`Bg`/`Btn` asosiy tizimi, sinf nomlari to'qnashuvini oldini olish va suyuq shisha me'yorlari
- [Demo yozish va sozlash qo'llanmasi](./demo.md): backend'siz ko'rish, talabga qarab ko'p tillilik, issiq yangilash va brauzer qabul qilish ro'yxati
- [Kompilyatsiya davrida ko'p tillilik va hujjatlashtirish me'yorlari](./i18n.md): so'zlarning formati, `$i18n` makro, dinamik ma'lumot manbalarining moslashuvchan yangilanishi va tarjimasi

## O'rnatish

Global CLI vositasini o'rnatish (avval [Bun](https://bun.sh/) o'rnatilishi shart):

```sh
bun i -g @webc.site/cli
```

Ushbu resurs manbada rivojlantirishda bog'liqliklar o'rnatilgach, skript orqali tez ishga tushirish mumkin:

```sh
bun i
bun dev
bun test
```

## Ishlatish

Komponent yaratish, ko'rsatish saytini ko'rishni ishga tushirish, ikki bosqichda mustaqil komponent paketini qurish va iste'molchi loyihaga yuklab olish:

```sh
# Yangi komponent scaffold yaratish
webc new Alert

# Barcha komponentlarni ko'rsatish saytini ko'rishni ishga tushirish (brauzerda http://127.0.0.1:3000 ga kirish)
webc dev

# Yakka komponent alohida sozlashni ishga tushirish (brauzerda http://127.0.0.1:3000 ga kirish)
webc dev Copy

# Mustaqil statik ko'rsatish saytini qurish va mahalliy ko'rish (HTML + Islands + demo kechikib yuklanadigan til paketi)
webc site --preview

# Birinchi qadam: o'qiladigan, npm bog'liqliksiz yuklab oshiladigan komponentlarni dist/dl ga qurish
webc dl

# Ikkinchi qadam: dist/dl dan onlayn URL havolalari va npm nashri uchun ikki qatlamli paketni dist/pub ga qurish
webc pub

# CDN yoki mahalliy katalogdan npm bog'liqliksiz komponentlar va ularning bog'liqliklarini src/ui ga yuklab olish (package.json o'zgarmaydi)
webc add Copy Toast -o src/ui
```

Shuningdek, ikkinchi bosqichda yaratilgan build natijasini brauzerda yoki frontend kodida onlayn URL orqali bevosita import qilish mumkin (sof uslub komponentlari faqat yon ta’sir sifatida import qilinadi):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paket tuzilishi

- [@webc.site/cli](../../pkg/cli/): CLI vosita, scaffold, sozlash, tarjima, ikki bosqichli qurilish, npm bog'liqliksiz yuklab olish va statik sayt paketlash jarayonlarini birlashtirgan
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstrakt sintaksis daraxti kompilyatori, import bog'liqliklari skaneri va `.nt` til paketini kompilyatsiya validatori
- [@webc.site/i18n](../../pkg/i18n/): Ko'p tilli holat boshqaruvi, global instanslararo shina, tablalararo kengaytirma va runtime talabga qarab yuklashchisi
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus validatsiya, umumiy bootstrap generator va `$i18n` kompilyatsiya konversiyasini birlashtirgan [Rsbuild](https://rsbuild.dev/) plagini
- [@webc.site/site](../../pkg/site/): Pug va regex'siz Markdown asosidagi statik saytlar va demo bo'linish dvigatel'i (sayt xaritasi, RSS, RealFavicon va tarixiy vaqt chizig'i bilan)

## Komponentlar katalogi

- `ui/<modul_ismi>/`: Barcha mustaqil havolalanib va yuklab oshiladigan birinchi darajali modullar [ui/](../../ui/) ostida tekis joylangan:
  - Sof JS vositalari (kichik camelCase nomlanishi, masalan, [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) va boshqalar): standart bo‘yicha faqat `_.js` va `i18n/<til>/README.md`ni o‘z ichiga oladi (interaktiv sinab ko‘rishni talab qiladigan `dom` kabi modullar `demo/` papkasini ham qo‘shib berishi mumkin), `_.styl` mavjud emas
  - Asosiy uslub komponentlari (`style` sinfi, katta camelCase nomlanishi): faqat `_.styl` va hech qanday JS eksportiga ega bo‘lmagan yon ta’sirli kirish nuqtasi `_.js`ni (o‘z uslubini hamda bog‘liq asosiy uslublarni import qiladi) o‘z ichiga oladi; `import 'https://.../Load.js'` usulida bevosita foydalaniladi
  - Interaktiv va layout komponentlari (`ui` sinfi, katta camelCase nomlanishi): `_.js`, `_.styl`, `i18n/<til>/README.md` va `demo/`ni o‘z ichiga oladi hamda sof funksiyali mount interfeysini eksport qiladi
  - `i18n/<til>/_.nt`: Bitta qatlamli tekis kalit-rejim so'zlari, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) shablon interpolyatsiyasini qo'llab-quvvatlaydi
  - `demo/`: Mustaqil ko'rish kirish nuqtasi va demo'ga maxsus `demo/i18n/<til>/_.nt` so'zlari, `dl`/`pub` komponent paketlari va asosiy sayt til paketlarini qurilganda avtomatik ajratiladi, bosh sahifaga kiritilmaydi
- `site/`: Komponentlar ko'rsatish saytini yig'ish qatlami, [site/](../../site/) ga qarang, [site.nt](../../site/site.nt) va Pug shablonlari asosida butun sayt skeleti va interfeys orollari yig'iladi

## Ichki komponentlar

### Asosiy uslublar

- [Badge](../../ui/Badge/): Suyuq shisha bayroqcha-teglar
- [Bg](../../ui/Bg/): Naqovsiz ipak yumshoq yorug'lik kanva foni
- [Btn](../../ui/Btn/): Suyuq shisha birlashtirilgan tugma tizimi
- [DocGrid](../../ui/DocGrid/): ikki ustunli va uch ustunli hujjat to'r layout uslublari
- [Lg](../../ui/Lg/): Suyuq shisha asosiy material va dizayn tokenlari
- [Load](../../ui/Load/): sof CSS aylanma yuklanish animatsiyasi va placeholder konteyner

### Interfeys komponentlari

- [Back](../../ui/Back/): Aylana mat shisha orqaga tugma
- [Box](../../ui/Box/): Modal oyna (overlay, yopish tugmasi va Esc yopishini qo'llab-quvvatlaydi)
- [Captcha](../../ui/Captcha/): Bog'liqliksiz ikkilik vizual interaktiv CAPTCHA va modal oyna jarayoni
- [Card](../../ui/Card/): Naqovsiz xira shisha kartalar va ro'yxatlar
- [CmdTab](../../ui/CmdTab/): Buyruq qatori va oʻrnatish manbasi yorliqlari almashinuv konteyneri
- [Copy](../../ui/Copy/): Bitta bosishda nusxalash belgi tugmasi komponenti (pushti eslatma va avtomatik tiklash bilan)
- [I18n](../../ui/I18n/): Koʻp tilli almashinuv tugmasi va virtual aylanma tanlov oynasi
- [Input](../../ui/Input/): Suzuvchi yorliqli suyuq shisha kiritish maydoni (RTL va xato holatini qoʻllab-quvvatlaydi)
- [Menu](../../ui/Menu/): Matli shisha yon panel navigatsiya menyusi
- [Nav](../../ui/Nav/): Shaffof suzuvchi yopishqoq navigatsiya paneli
- [NavMenu](../../ui/NavMenu/): Moslashuvchan yuqori navigatsiya paneli va mobil qism shafka menyusi
- [Pop](../../ui/Pop/): Yengil shisha holati suzuvchi pushti eslatma komponenti
- [Scroll](../../ui/Scroll/): Yengil virtual qoʻshma aylanma chiziq konteyneri
- [Search](../../ui/Search/): Global buyruq paneli qidiruv komponenti (til almashinuvda yangilanmasdan yangilashni qoʻllab-quvvatlaydi)
- [Select](../../ui/Select/): Suyuq shisha pastga tashlab tanlash (dinamik tanlovlarni yangilashni qoʻllab-quvvat
- [Side](../../ui/Side/): Chap va oʻng tomondan sirgʻalib chiquvchi mat stakan yon panel
- [Tab](../../ui/Tab/): Tablar orasida almashish komponenti (uzluksiz chukurchalar, tablar yangilanishi va doimiy saqlashni qoʻllaydi)
- [Timeline](../../ui/Timeline/): Yil boʻyicha gʻuruhlangan blog vaqtxati yon paneli va mobil qurilmada shkaft
- [Toast](../../ui/Toast/): to'plangan yengil xabar bildirishnoma chiziği (oddiy va xato holatlarini qo'llab-quvvatlaydi)
- [Toc](../../ui/Toc/): matn bo'yicha aylanishda yorqinlangan suzuvchi jadval paneli

### Matn turlashi

- [Code](../../ui/Code/): yorug' kod bloki konteyneri va bir bosishda nusxalash
- [H1](../../ui/H1/): markazlashtirilgan metall gradient sarlavha
- [Md](../../ui/Md/): yengil xavfsiz Markdown renderlash komponenti (gidratlashtirilgan kod bloklari nusxalash tugmasi bilan)
- [O](../../ui/O/): ko'k halqali bo'lim kichik sarlavhasi

### Sof JS vositalari

- [key](../../ui/key/): klaviatura kiritish holatini aniqlash va kirish qulayligi yoqilish nuqtasi
- [lazyMount](../../ui/lazyMount/): kesishish ko'rinishida kechikish bilan o'rnatilgan yuqorixarajatli demo yoki modul
- [link](../../ui/link/): bir xil manba havolalarini ushlab qolish va tashqi havolalarga `_blank` belgisi
- [markdown](../../ui/markdown/): nol regular ifodali holat mashinasi Markdown tahlilchisi va xavfsizlik filtri
- [math](../../ui/math/): talabga qarab yuklanadigan nol regular ifodali TeX dan MathML ga kompilyator
- [outTap](../../ui/outTap/): element tashqarisida bosilishni kuzatish
- [pjax](../../ui/pjax/): nol to'liq sahifa yangilash bilan asosiy sahifa hududini silliq almashtiruvchi
- [rx](../../ui/rx/): minimal reaksiq qiymat konteyneri va hosila obunalar
- [scrollHide](../../ui/scrollHide/): pastga aylanishda yashirish, yuqoriga aylanishda ko'rsatish
- [scrollSpy](../../ui/scrollSpy/): hujjat sarlavha joylashuvi aylanish kuzatuvi
- [store](../../ui/store/): lokal doimiy kalit-qadmat o'qish/yozish

## Testlash va tasdiqlash

Repo ildiz papkasida `bun test` ni ishga tushirish toʻliq test toʻplamini ishga tushiradi, quyidagilarni qamrab oladi:

- `$i18n` kompilyatsiya davrida qayta yozilishi, bogʻliqliklarni skanerlash, `demo/` lugʻa turlari chegaralarini ajratish va `.nt` tekshiruv
- Headless komponentlar runtime muhiti, regular ifodalarsiz Markdown/MathML tahlil qilgichi va koʻp tilli real vaqtda til almashish
- Ikki bosqichli tarqatish yigʻilishi (`dl` -> `pub` -> `add`), CLI jarayoni va mustaqil statik namoyish sayti yigʻilishi

## Tarjima sozlamalari

`webc tran` ni ishga tushirish yoki yigʻilish buyrugʻida `--tran` berilganda, `.nt` lugʻa turlari va hujjatlar [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) orqali tarjima qilinadi.

Repo ildiz papkasidagi [i18n.nt](../../i18n.nt) namunasi:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: skanerlanadigan tarjima katalogi uchun wildcard
- `from`: manba til kodi
- `to`: maqsad til kodlari roʻyxati, kiritilmaganda asbobning ichki barcha maqsad tillariga tarjima qilinadi

Har bir boʻlim paketining interfeys tavsifi va buyruq qatorining toʻliq parametr roʻyxati boʻyicha batafsil maʼlumot [CLI hujjatida](../../pkg/cli/i18n/zh/README.md) keltirilgan.
