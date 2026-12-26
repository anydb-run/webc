# webc

Minimalistik, freymerksiz funksional veb komponentlar tizimi va qurilish vositalar zanjiri.

Har bir komponent mustaqil katalogda manba kodi, uslublar, ko'p tilli so'zlar va ko'rish kirish nuqtasi sifatida saqlanadi; qurilish bosqichida npm bog'liqliksiz, to'g'ridan-to'ri yuklab olib o'zgartirish yoki onlayn URL orqali `import` qilish mumkin bo'lgan nativ ESM mahsulotlarni chiqarish qo'llab-quvvatlanadi.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) asosida kompilyatsiya davrida `$i18n` chaqiruvlarini qayta yozish, ishlab chiqarishda kalit nomi bo'yicha so'z olish, nashrda massiv indeksi bo'yicha so'z olish, til almashtirilganda interfeys matnini sayta qayta yuklashsiz joyida yangilash.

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

# CDN yoki mahalliy katalogdan npm'siz komponentlarni va ularning bogʻliqliklarini ext/webc ga yuklab olish (package.json ni oʻzgartirmasdan)
webc add Copy Toast
```

Shuningdek, ikkinchi bosqichda yaratilgan build natijasini brauzerda yoki frontend kodida onlayn URL orqali bevosita import qilish mumkin (sof uslub komponentlari faqat yon ta’sir sifatida import qilinadi):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paket tuzilishi

- [@webc.site/3d](../../pkg/3d/): WGSL shadery kichiklashtirgich, Rspack yuklashchi va WebGPU tekshirish mezonlari asboblari, batafsil [3D asboblar hujjati](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): CLI vosita, scaffold, sozlash, tarjima, ikki bosqichli qurilish, npm bog'liqliksiz yuklab olish va statik sayt paketlash jarayonlarini birlashtirgan
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstrakt sintaksis daraxti kompilyatori, import bog'liqliklari skaneri va `.nt` til paketini kompilyatsiya validatori
- [@webc.site/pugc](../../pkg/pugc/): Pug shablonlar kompilyatori, server tomonidagi HTML renderlash funksiyalari va brauzer tomonidagi incremental DOM modullarini hosil qiladi
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus validatsiya, umumiy bootstrap generator va `$i18n` kompilyatsiya konversiyasini birlashtirgan [Rsbuild](https://rsbuild.dev/) plagini
- [@webc.site/site](../../pkg/site/): Pug va Markdown asosidagi statik sayt va demo subpaket mexanizmi, batafsil [sayt qurish interfeysi](../../pkg/site/i18n/zh/README.md)

## Komponentlar katalogi

- `ui/<modul_ismi>/`: Barcha mustaqil havolalanib va yuklab oshiladigan birinchi darajali modullar [ui/](../../ui/) ostida tekis joylangan:
  - Toza JS asboblari (kichik tuya nomlash, masalan [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) va boshqalar): Standartda faqat `_.js` va `i18n/<til>/README.md` mavjud (o'zaro ta'sir sinash kerak bo'lgan `dom` kabi modullar `demo/` qo'shish mumkin), `_.styl` yo'q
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
- [Hero](../../ui/Hero/): moslashuvchi bosh sahifa birinchi ekrani layout uslubi
- [Lg](../../ui/Lg/): Suyuq shisha asosiy material va dizayn tokenlari
- [Load](../../ui/Load/): sof CSS aylanma yuklanish animatsiyasi va placeholder konteyner

### Interfeys komponentlari

- [Bar](../../ui/Bar/) Kechikib ko'rsatiladigan yuqori yuklanish progress paneli
- [Back](../../ui/Back/): Aylana mat shisha orqaga tugma
- [Box](../../ui/Box/): Modal oyna (overlay, yopish tugmasi va Esc yopishini qo'llab-quvvatlaydi)
- [BoxMd](../../ui/BoxMd/) Oynada ko'p tilli Markdown hujjatlarini ko'rsatish
- [Auth](../../ui/Auth/) Ko'p hisob sessiyalarini boshqarish, talab bo'yicha email, telefon, uchinchi tomon tizimga kirish, ro'yxatdan o'tish va parolni tiklash
- [Captcha](../../ui/Captcha/) — callback orqali punkt-tanish captcha'ga ulaniladi, ichiga joylashtirish, pop-up oyna va oflayn namoyish rejimlarini qo'llab-quvvatlaydi
- [Captcha.api](../../ui/Captcha.api/) — binary HTTP orqali captcha'ga ulaniladi, unga mos Bun serveri misoli ham berilgan
- [Card](../../ui/Card/): Naqovsiz xira shisha kartalar va ro'yxatlar
- [CmdTab](../../ui/CmdTab/): Buyruq qatori va oʻrnatish manbasi yorliqlari almashinuv konteyneri
- [Copy](../../ui/Copy/): Bitta bosishda nusxalash belgi tugmasi komponenti (pushti eslatma va avtomatik tiklash bilan)
- [Http404](../../ui/Http404/) O'zaro ta'sirli 404 sahifasi va qaytish havolasini taklif qiladi
- [I18n](../../ui/I18n/): Koʻp tilli almashinuv tugmasi va virtual aylanma tanlov oynasi
- [Input](../../ui/Input/): Suzuvchi yorliqli suyuq shisha kiritish maydoni (RTL va xato holatini qoʻllab-quvvatlaydi)
- [InputCode](../../ui/InputCode/) Tekshiruv kodini yuborish va hisob bo'yicha qayta yuborish timerini boshqarish
- [InputPassword](../../ui/InputPassword/) Ko'rsatilishi va yashirilishi o'zgarishi mumkin bo'lgan parol kiritish maydoni
- [Menu](../../ui/Menu/): Matli shisha yon panel navigatsiya menyusi
- [Nav](../../ui/Nav/): Shaffof suzuvchi yopishqoq navigatsiya paneli
- [NavMenu](../../ui/NavMenu/): Moslashuvchan yuqori navigatsiya paneli va mobil qism shafka menyusi
- [LinkMenu](../../ui/LinkMenu/) Yuqori panelning tashqi havola menyusi, platforma ikonkalarini va yagona havola orqali to'g'ridan-to'g'ri o'tishni qo'llab-quvvatlaydi
- [Pop](../../ui/Pop/): Yengil shisha holati suzuvchi pushti eslatma komponenti
- [Scroll](../../ui/Scroll/): Yengil virtual qoʻshma aylanma chiziq konteyneri
- [Search](../../ui/Search/): Global buyruq paneli qidiruv komponenti (til almashinuvda yangilanmasdan yangilashni qoʻllab-quvvatlaydi)
- [DropMenu](../../ui/DropMenu/) Uchburchak tugma orqali amallarni ochish, klaviatura navigatsiyasi va aylanish konteynerini qo'llash
- [DropChoice](../../ui/DropChoice/) Chapdagi strelkasi bilan joriy tanlovni belgilovchi tanlovli tushirib chiqarish menyu
- [DropGrid](../../ui/DropGrid/) Uchburchak tugma orqali avtomat joylashtirilgan ikonka menyusini ochish
- [DropBar](../../ui/DropBar/) Qator kengligiga qarab sig'maydigan ikonka tugmalarni menyuga yig'ish
- [Select](../../ui/Select/): Suyuq shisha pastga tashlab tanlash (dinamik tanlovlarni yangilashni qoʻllab-quvvat
- [Side](../../ui/Side/): Chap va oʻng tomondan sirgʻalib chiquvchi mat stakan yon panel
- [Tab](../../ui/Tab/): Tablar orasida almashish komponenti (uzluksiz chukurchalar, tablar yangilanishi va doimiy saqlashni qoʻllaydi)
- [TagFilter](../../ui/TagFilter/) Belgilar bo'yicha vaqt chizig'i kartalarini saralash
- [Timeline](../../ui/Timeline/): Yil boʻyicha gʻuruhlangan blog vaqtxati yon paneli va mobil qurilmada shkaft
- [Toast](../../ui/Toast/): to'plangan yengil xabar bildirishnoma chiziği (oddiy va xato holatlarini qo'llab-quvvatlaydi)
- [Toc](../../ui/Toc/): matn bo'yicha aylanishda yorqinlangan suzuvchi jadval paneli

### Matn turlashi

- [Code](../../ui/Code/): yorug' kod bloki konteyneri va bir bosishda nusxalash
- [H1](../../ui/H1/): markazlashtirilgan metall gradient sarlavha
- [Md](../../ui/Md/): yengil xavfsiz Markdown renderlash komponenti (gidratlashtirilgan kod bloklari nusxalash tugmasi bilan)
- [O](../../ui/O/): ko'k halqali bo'lim kichik sarlavhasi

### 3D aktivlar

- [Logo3d](../../ui/Logo3d/): rasmiy sayt bosh sahifasidagi 3D logotip, kirishda diagonallik kesim, qaytishli hover va bosishda qayta ko'rsatish qo'llab-quvvatlanadi
- [Stage3d](../../ui/Stage3d/): 3D kanvas va statik zaxira rasm almashtirish konteyneri
- [Text3d](../../ui/Text3d/): ko'p tilli 3D matn renderi
- [TextReveal](../../ui/TextReveal/): harfma-harf va so'zma-so'z paydo bo'lish animatsiyasi
- [Word3d](../../ui/Word3d/): ikonka bilan sinxron 3D so'z logotipi

### Sof JS vositalari

- [$i18n](../../ui/$i18n/) Til paketlarini yuklash, til almashtirish va so'z beklari o'zgarishiga obuna bo'lish, batafsil [ko'p tilli ishlaydigan muhit](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Tugun, hodisa va boshqaruvdan chiqarish funksiyalarini qayta ishlatish
- [ease](../../ui/ease/): animatsiya progressi, interpyolyatsiya va easing funksiya
- [key](../../ui/key/): klaviatura kiritish holatini aniqlash va kirish qulayligi yoqilish nuqtasi
- [lazyMount](../../ui/lazyMount/): kesishish ko'rinishida kechikish bilan o'rnatilgan yuqorixarajatli demo yoki modul
- [link](../../ui/link/): bir xil manba havolalarini ushlab qolish va tashqi havolalarga `_blank` belgisi
- [markdown](../../ui/markdown/): nol regular ifodali holat mashinasi Markdown tahlilchisi va xavfsizlik filtri
- [math](../../ui/math/): talabga qarab yuklanadigan nol regular ifodali TeX dan MathML ga kompilyator
- [net](../../ui/net/): Sayt API prefiksi, uzatish funksiyasi va HTTP xato qaytaruvini sozlash
- [outTap](../../ui/outTap/): element tashqarisida bosilishni kuzatish
- [router](../../ui/router/) Mijoz tomonidagi yo'nalish, sahifa yuklash va ko'rinish almashtirishni boshqarish
- [rx](../../ui/rx/): minimal reaksiq qiymat konteyneri va hosila obunalar
- [scrollHide](../../ui/scrollHide/): pastga aylanishda yashirish, yuqoriga aylanishda ko'rsatish
- [scrollSpy](../../ui/scrollSpy/): hujjat sarlavha joylashuvi aylanish kuzatuvi
- [store](../../ui/store/): lokal doimiy kalit-qadmat o'qish/yozish
- [textFit](../../ui/textFit/): offscreen kanvas o'lchov va dinamik shrift o'lchamini moslash
- [textSegment](../../ui/textSegment/): so'z va grafemalar bo'yicha matnni bo'lish
- [wgpu](../../ui/wgpu/): yengil WebGPU runtime primsi va umumiy shadery fragmentlari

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
