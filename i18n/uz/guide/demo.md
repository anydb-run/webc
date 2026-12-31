# Namoyiш ёзиш ва хатоликларни тўғрилаш қўлланмаси

Ҳар бир компонент `ui/<Comp>/demo/` папкасида ўз-ўзига ярашмас мустақил алдын кўришга эга бўлиб, орқа тизимнинг боғлиқ йўлларидан қўчган ва кўп тилли мослашувни таъминлайди; бу эса мустақил хатоликларни тўғрилаш ва браузерда автоматлаштирилган қабулни осонлаштиради.

## 1. Namoyиш ёзиш қоидалари (`ui/<Comp>/demo/`)

- Kirish fayli `demo/_.js` sof funksiya `(dom) => unmount`ni eksport qiladi, o'chirish paytida `$unRoot(wrap, [...])` orqali komponentlar, `i18n` obunalari va DOM tugunlarini tozalaydi.
- Namoyиш matni `demo/i18n/zh/_.nt` файлида ёзилади ва `$i18n` орқали жойида янгиланади (табиий тилдаги қаторларни қатъий кодда ифоқлаш, шунингдек, `demo/i18n/` папкаси мавжуд бўлмаганда компонентнинг ўз `_.nt` файлидан кўчириб ишлатиш тақиқланади).
- Умумий контейнер макетини тўқимодоқларда [ui/_demo](../../../ui/_demo/_.js) элементларидан (масалан, `DemoRow`, `DemoCol`, `DemoMsg`) фойдаланиш афзал; компонент namoyишига хос услублар `demo/_.styl` файлида ёзилади; namoyиш maқсадидаги масофалар, фонлар ёки ташқи чораларни компонентнинг ўз `_.styl` файлига киритиш тақиқланади.
- `demo/_.styl` файлида `@import '../_.styl'` ёки компонентлараро `@import` ишлаш тақиқланади; namoyиш қилинаётган компонент ва унинг боғлиқ компонентлари JS `import` орқали киритилади.
- Тақлидий маълумотлар орқали асосий ҳолатлар ва типик ўзаро таъсирларни кўрсатинг; такрорланувчи ва ортиқча элементлардан қочинг:
  - Namoyishda komponent nomini, uzun tavsiflarni yoki «Xitoycha / Inglizcha» til almashish tugmasini takroran yozmang
  - Namoyиш saytining юқори панжарасига [I18n](../../../ui/I18n/) аллақачон интеграция қилинган; якка компонентни `bun dev <Comp>` орқали хатоликларни тўғрилаётганда, [dev.js](../../../pkg/cli/src/cmd/dev.js) юқори ўнг бурчакда глобал тил алмаштиришни автоматик равишда ўрнатади
  - Modall oynаlar turlidagi komponentlar (masalan, [Box](../../../ui/Box/)) tugmani bosish orqali ishga tushiriladi; komponent o'rnatilganda avtomatik ochilib, butun sahifani to'sib qolmasligi kerak

## 2. Mahalliy xatoliklarni to'g'rilash buyruqlari

- Butun kutubxona namoyиш saytini aldin ko'rishni ishga tushirish (`ui/` komponentlari yoki kiritmalar qo'shilgan yoki o'zgartirilganda indeks avtomatik qayta tuziladi va issiq yangilanish amalga oshiriladi):

```sh
bun dev
```

- Yakka komponentning izolatsiyalangan aldin ko'rinisini ishga tushirish (HMR va kirilmalar issiq yangilanishini qo'llab-quvvatlaydi):

```sh
bun dev Copy
```

- Brauzerda yagona manzil — `http://127.0.0.1:3000` (`localhost` o'rniga `127.0.0.1`dan foydalaning).

## 3. Brauzerda qabul qilingan tekshiruv ro'yxati

- Konsol va tarmoq so'rovlariда 4xx/5xx xatolari yoki skript nuqsonlari yo'qligini tekshiring.
- Stol kompyuteri (`1280x800`) va mobil qurilma (`390x844`) versiyalarda gorizontal skroll tasmasining tashqariga chiqishi yo'qligini tekshiring.
- Tillarni (masalan, xitoycha / inglizcha / yaponcha / arabcha RTL) almashtirganda namoyиш sarlavhasi, tugmalar va holat matnlari joyida sinxron yangilanishini tekshiring.
- Belgichalar, tushiriladigan ro'yxatdan tanlov, oynaning ochilishi va Esc/to'siq orqali yopilishi, nusxalash signali, qidiruv filtri hamda klaviaturada navigatsiya normal ishlashini tekshiring.
- Kartochkalar ro'yxati, kiritish maydonlari, kod qutilari va ikonka tugmalarning chegaralari moslashgan bo'lib, matn siqilib, qatorga o'tmasligi kerak.
