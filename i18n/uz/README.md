# webc

Web va Lynx uchun frameworksiz funktsional komponentlar tizimi va qurish vositalari zanjiri.

Har bir komponent manba kodi, uslublari, koʻp tilli yozuvlari va koʻrish uchun kirish nuqtasini alohida katalogda saqlaydi; qurish bosqichida npm bogʻliqliklarisiz, toʻgʻridan-toʻgʻri yuklab olib oʻzgartirish yoki onlayn URL orqali `import` qilish mumkin boʻlgan native ESM mahsulotini chiqarish qoʻllab-quvvatlanadi.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) asosida kompilyatsiya vaqtida `$i18n` chaqiruvlarini joylashuv indeksi boʻyicha til paketidan oʻqiladigan murojaatga qayta yozadi; til almashtirilganda sahifani qayta yuklamasdan interfeys matni joyida yangilanadi.

Rivojlantirish davrida yozuvlar komponentlar boʻyicha talabga koʻra yuklanadi va issiq yangilanish qoʻllab-quvvatlanadi; mustaqil nashr paketida tegishli til komponentlar boʻyicha talabga koʻra yuklanadi; butun sayt qurilishida esa tillar boʻyicha kontent xeshi fayllariga birlashtiriladi, ixtiyoriy ravishda obyekt xotirasiga yuklash yoki mahalliy katalogga yozish mumkin.

## Oʻrnatish

Buyruq qatori vositasini global oʻrnating (avval [Bun](https://bun.sh/) oʻrnatilgan boʻlishi kerak):

```sh
bun i -g @webc.site/cli
```

## Foydalanish

Komponent yarating, namoyish sayti koʻrinishini ishga tushiring, mustaqil komponent paketini ikki bosqichda quring va isteʼmolchi loyihasiga yuklab oling:

```sh
# Yangi komponent shabloni yaratish
webc new Alert

# Barcha komponentlar namoyish sayti koʻrinishini ishga tushirish
webc dev

# Bitta komponentni izolyatsiyada debug qilishni ishga tushirish (ixtiyoriy ravishda Lynx debug oqimini yoqish)
webc dev Copy --lynx

# Birinchi qadam: oʻqiladigan, npm bogʻliqliklarisiz yuklab olinadigan komponentlarni dist/dl ga qurish
webc dl

# Ikkinchi qadam: dist/dl dan onlayn URL havolasi va npm nashri uchun ikki qatlamli paketni dist/pub ga qurish
webc pub

# CDN yoki mahalliy katalogdan komponent va uning bogʻliqliklarini npm-siz src/ui ga yuklab olish (package.json ni oʻzgartirmasdan)
webc add Copy Toast -o src/ui

# Butun sayt uchun ishlab chiqarish resurslari va kontent xeshi til paketlarini qurish
webc build --target all
```

Shuningdek, ikkinchi qadamda qurilgan mahsulotni brauzerda yoki frontend kodida onlayn URL orqali toʻgʻridan-toʻgʻri import qilish mumkin:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paket tuzilmasi

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): buyruq qatori vositasi; shablon yaratish, debug qilish, tarjima, ikki bosqichli qurish, npm-siz yuklab olish va butun saytni paketlash jarayonlarini birlashtiradi
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` mavhum sintaksis daraxti kompilyatori, import bogʻliqliklarini skanerlovchi va `.nt` til paketlari kompilyatsiyasi tekshiruvchisi
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): koʻp tilli holat boshqaruvi, global nusxalararo shina, tablararo translyatsiya va ikki platforma uchun ish vaqti yuklagichi
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web va [Lynx](https://lynxjs.org/) uchun qurish konfiguratsiyasini birlashtiruvchi [Rsbuild](https://rsbuild.dev/) plagini va namoyish sayti middleware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): brauzerning native tugun operatsiyalari, uslub kiritish, hodisalarni bogʻlash, almashish buferi va virtual aylantirish paneli primitivlari
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI asosidagi ikki platformada moslashtirilgan tugun primitivlari va asosiy/fon ikki oqimli koʻprik
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimal sof funksiyali reaktiv qiymat konteyneri va hosilaviy obuna primitivlari

## Komponentlar katalogi

Har bir komponent `ui/<komponent nomi>/` ostida joylashgan boʻlib, barcha ish vaqti va hujjat resurslarini oʻz ichiga oladi:

- `_.js`: komponentning asosiy kirish nuqtasi, `(dom, ...args) => unmount` oʻrnatish funksiyasini eksport qiladi
- `_.styl`: [Stylus](https://stylus-lang.com/) uslublari, komponent ildiz klass nomi doirasida yoziladi, komponentlararo `@import` qilinmaydi
- `i18n/<til>/_.nt`: bir qatlamli tekis kalit-qiymat yozuvlari, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) shablon interpolatsiyasini qoʻllab-quvvatlaydi
- `i18n/<til>/README.md`: komponent tavsifi hujjati, birinchi qatordagi sarlavha namoyish sayti indeksi xulosasi uchun ishlatiladi
- `demo/`: mustaqil koʻrish kirish nuqtasi, mustaqil yuklab olinadigan paket qurilganda avtomatik ravishda eʼtiborsiz qoldiriladi

## Oʻrnatilgan komponentlar

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): yorliq va koʻp qatorli tavsifga ega konteyner kartasi
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): bir bosishda nusxalash tugmasi, holat bildirishi va avtomatik tiklash bilan
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): ochiladigan til tanlagichi
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): platformalararo moslashtirilgan suzuvchi aylantirish paneli konteyneri
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): holatni almashtiruvchi yorliqli panel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): yuqoridagi yengil bildirishnoma, avtomatik yopilish, navbatni almashtirish va Esc tugmasi bilan chiqishni qoʻllab-quvvatlaydi

## Tarjima konfiguratsiyasi

`webc tran` ni ishga tushirganda yoki qurish buyrugʻiga `--tran` uzatilganda, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) orqali `.nt` yozuvlari va hujjatlar tarjima qilinadi.

Ombor ildiz katalogidagi `i18n.nt` namunasi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: tarjima uchun skanerlanadigan kataloglar joker belgisi
- `from`: manba til kodi
- `to`: maqsad tillari kodlari roʻyxati; koʻrsatilmasa, vositaning ichki barcha maqsad tillariga tarjima qilinadi

Har bir kichik paket interfeysi tavsifi va buyruq qatori toʻliq parametrlari roʻyxati [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) hujjatida batafsil keltirilgan.
