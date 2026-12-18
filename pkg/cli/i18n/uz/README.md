# @webc.site/cli

`webc` — komandaliq asbob bo‘lib, komponent skeletlarini yaratish, issiq yangilash orqali xatolarni tuzatish, ikki bosqichli mustaqil veb-komponentlarni qurish, npm ishtirokisiz komponentlarni yuklab olish va o‘rnatish, ko‘p tilli tarjima va kompilyatsiya hamda statik namoyish saytlarini yaratishdan iborat.

Har bir bo'buyruq shu yo'l bo'yicha modul sifatida eksport qilinadi va Node yoki Bun skriptlarida dasturlash usuli bilan chaqirilishi mumkin.

## O'rnatish

Global buyruq qatori asbobini o'rnatish (avval [Bun](https://bun.sh/) o'rnatilishi shart):

```sh
bun i -g @webc.site/cli
```

## Ishlatish

Yakka komponent yoki to'liq demonstratsiya saytini yaratish va ko'rish:

```sh
# ui/Alert ostida komponent, uslublar, atamalar va namoyish shablonini yaratish
webc new Alert

# To'liq kutubxona demonstratsiya sayti uchun ishlab chiqish serverini ishga tushirish
webc dev

# Bitta komponent uchun debug serverini ishga tushirish
webc dev Copy
```

`webc add api` komandasini ishga tushirib, sayt so‘rovlarining, tasdiqlash kodining va kirish oynasining standart sozlamalarini o‘rnating. Dastlabki tashkil etishda ishtirok etadigan har bir modul o‘zining `default.js` faylini saqlab qoladi; mahalliy o‘zgartirishlardan keyin qayta o‘rnatilganda bu o‘zgartirishlar saqlanib qoladi. `--force` dan foydalanish mahalliy o‘zgartirishlarni yozib tashlaydi. Batafsil ma’lumot uchun [Butun saytga dastlabki tashkil etish](https://webc.site/zh/ui/api) bo‘limiga qarang.

Ikki bosqichda mustaqil komponentni quring va uni maqsadli katalogga yuklab oling.

```sh
# 1-bosqich: ui/ ni o'qiladigan, nisbiy yo'lli, npm'dan mustaqil yuklab olinadigan komponentlarga (dist/dl) kompilyatsiya qilish
webc dl

# 2-bosqich: dist/dl dan CDN/npm uchun chop etilishiga mo'ljallangan siqilgan va onlayn URL import qobiliyatiga ega mahsulotlarni (dist/pub) generatsiya qilish
webc pub

# Standart npm CDN dan Copy va uning bog‘liq komponentlarini src/ui ga yuklab oling (package.json ni o‘zgartirmay)
webc add Copy

# Kerak bo‘lsa, faqat belgilangan tilni yuklab oling, manba yoki chiqarish katalogini o‘zgartiring
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Namoyish saytini yoki til paketini tarjima qilib yaratish:

```sh
# .nt sintaksisini tekshirish va @i18n.site/sdk orqali inkremental tarjima bajarish
webc tran

# Faqat til paketlarini dist/i18n ga kompilyatsiya qilish
webc i18n

# Mustaqil namoyish saytini yaratish (bir vaqtda /c/ onlayn komponentlar paketi va komponentlar bo‘yicha sekin yuklanadigan namoyish til paketlarini eksport qiladi), lokal oldindan ko‘rishni ishga tushirish mumkin
webc site --preview
```

## Command satri parametrlari

### `new <name>`

Ko‘rsatilgan komponent katalogida sof funksional komponent skeletini yaratish, shu bilan birga `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` va `demo/i18n/<from>/_.nt` fayllarini yaratish.

- <name>: Majburiy joylashuv parametri, komponent nomi
- --ui-dir: Komponentlar kutubxonasining ildiz katalogi, standart qiymati `ui`
- --from: Manba til kodi, standart qiymati `zh`

### `dev [comp]`

Bitta komponentni izolyatsiyalab xatolarni tuzatish yoki namoyish sayti ishlab chiqish serverini ishga tushirish.

- `[comp]`：ixtiyoriy komponent nomi, kўrsatilmaganida butun sayt namoyish xizmati ishga tushiriladi
- `--ui-dir`：komponentlar kutubxonasining ildiz katalogi, standart — `ui`
- `--site-dir`: sayt manbaviy kodi katalogi, standart qiymat — `site`
- `--conf, -c`: sayt konfiguratsiya faylining yo‘li; standart ravishda `<site-dir>/site.nt` o‘qiladi
- `--from`：manba til kodi, standart — `zh`
- `--ext`: sayt yo‘llari kengaytmasini almashtirish
- `--port`：Web debug porti, standart qiymat `3000`
- `--host`：tinglovchi xost manzili, standart — `127.0.0.1`

### `dl`

Qurilish birinchi bosqichi: komponent katalogini o'qiladigan, npm bog'liqliklarsiz mustaqil ESM katalogiga kompilyatsiya qilish (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, umumiy runtime `_/` va `manifest.json`).

- `--ui-dir`: komponent kutubxonasining ildiz katalogi, standart `ui`
- `--from`: manba til kodi, standart `zh`
- `--out`: chiqish katalogi, standart `dist/dl`
- `--tran`: qurilishdan oldin `tran` inkremental tarjimalashni ishga tushirish, standart `false`

### `pub`

Ikkinchi qadam — qurish: faqat `dl` chiqish katalogini o‘qib, ildiz katalogida siqilgan `<Comp>.js` (ichki CSS, `svg/<hash>.js` fayllarini takrorlardan xoli qilib ajratish, har bir komponent uchun alohida `i18n/<Comp>/<lang>.js` kataloqlari) hamda `dl/` quyi kataloqlarini o‘z ichiga olgan ikki qatlamli tarqatish paketini hosil qilish.

- `--dl`：Биринчи қадамда натижалар каталогини яратиш, стандарт равишда `dist/dl`
- `--out`: paketni chiqarish uchun manzil, standart `dist/pub`
- `--name`：яратилган `package.json` paketining nomi, standart qiymati `@webc.site/ui`
- `--ver`：paket versiyasini belgilaydi, ko‘rsatilmaganda joriy ishchi katalogdagi `package.json` faylidan o‘qiladi yoki `0.1.0` qiymatiga qaytadi

### `add <comp..>`

Биринчи қадамдаги `dl` маҳсулотидан нолта npm компонентини ва уларнинг ўтказма қарамликларини мақсадли каталогга юклаб олинг, меҳмон `package.json` файлини ўзгартирманг, шунингдек, чиқариш каталогида маҳаллий қўлда ўзгартирилган файлларни ҳимоя қиладиган `cache.csv` файлини сақланг (маҳаллий ўзгартиш аниқланганда, табиий ҳолда ўтказиб юборилади ва устидан ёзилмайди).

- `<comp..>`: majburiy joylashuv parametri, komponent nomi (`Copy`), paketning cheklangan nomi (`@scope/pkg@ver/Comp`) yoki onlayn URLni qo‘llab-quvvatlaydi
- `--from, --src`: komponent manbai; npm paket nomi, mahalliy katalog yoki masofaviy HTTP manzilini qo‘llab-quvvatlaydi; standart qiymat — `@webc.site/ui`
- `-o, --out`：мақсадни ёзиш каталоги, стандарт равишда `src/ui`
- `--lang`: yuklab olinadigan tillar kodlari roʻyxatini belgilaydi (asosiy til doimo saqlanib qoladi; koʻrsatilmaganda mavjud boʻlgan barcha tillar yuklab olinadi)
- `--force`：маҳаллий қўлда ўзгартирилган файллар мавжуд бўлганда уларни мажбуран устига ёзиш, стандарт ҳолатда `false`

Koʻp tilli komponentlar nisbiy import orqali `$i18n/_.js` ga bogʻliq boʻladi. `webc dl` komponent kirish nuqtasini, kirish nuqtasi havola qilgan yordamchi JS modullarini va `default.js` dagi `$i18n` makroslarini kompilyatsiya qiladi. `webc add` ushbu modulni avtomatik oʻrnatadi; alohida oʻrnatishda `webc add '$i18n'` ishlatiladi, CDN ga joylashtirilganda esa unga mos `$i18n.js` hosil boʻladi.

### `site [mode]`

Qurilish rejimini tanlash uchun `webc site app`, `webc site page` yoki `webc site s3` dan foydalaning. Parametr ko‘rsatilmaganda `page` rejimi qo‘llanadi. Repozitoriyda `webc site` o‘rniga `bun site` dan foydalanish mumkin.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` mobil WebView uchun mos keladi. Kirish nuqtasi `#/zh/doc/dev` shaklidagi yo‘l orqali belgilanadi. Sahifa ma’lumotlari, namoyishlar, atamalar va kodga bog‘liqliklarning barchasi bitta JS fayliga jamlanadi. Uslublar paket ichiga integratsiya qilinadi va tizim shriftlaridan foydalaniladi. Biznes interfeyslarini baribir ilova ta’minlaydi.
- `page` butun `page/` katalogini saytning ildiz katalogiga joylaydi. Har bir yo‘l uchun standart ravishda tegishli katalogda `index.html` yaratiladi; `/zh/doc/dev` manziliga kirganda oldindan renderlangan hujjatni o‘qish mumkin. Sayt ichidagi o‘tishlar JSON fayllarini zarur bo‘lganda yuklaydi. 404, RSS, sayt xaritasi, ikonkalar va `/c/` komponentlar paketi saqlanib qoladi.
- `s3` avval `assets/` ichidagi obyektlarni `mime.json` da ko‘rsatilgan Content-Type asosida alohida resurs domeniga yuklaydi, so‘ngra `www/` ni joylaydi. Resurs domeni asosiy saytning undan ma’lumot olishiga ruxsat berishi, asosiy sayt Cookie larining domen diapazoni esa resurs domenini qamrab olmasligi kerak. HTML va SEO fayllari asosiy saytda qoladi.

Joylash sozlamalarini `site/site.nt` fayliga yozing; rejimni almashtirishda faqat rejim nomi yuboriladi.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` — uchala rejim uchun umumiy chiqish ildiz katalogi. `ui_dir` komponentlar kutubxonasi katalogini, `from` esa manba tilini belgilaydi.
- `page.prefix` resurslar yo‘lini belgilaydi; standart qiymat `/a/`. Uni `/static/` ga o‘zgartirganda resurslar `page/static/` ichiga ham yoziladi.
- `s3.prefix` ga alohida resurs domeni va yo‘lini kiriting. Joylashdan oldin namuna domenini almashtiring. `s3.extensionless` ni `false` qilish turli fayllarning asl kengaytmalarini saqlab qoladi.
- Veb-sahifaning har ikkala rejimida `ext: .html` orqali sahifa kengaytmalarini saqlab qolish mumkin; `cdn_out` orqali esa resurslar uchun alohida chiqish katalogini belgilash mumkin. Chiqish katalogi ish katalogiga nisbatan talqin qilinadi va qurilish paytida tozalanadi, shuning uchun maxsus katalogdan foydalaning.
- Yuqori darajada `tran: true` ni belgilash qurilishdan oldin inkremental tarjimani ishga tushiradi; standart holatda o‘chirilgan.

`publish` `site.nt` bilan bir katalogdagi JS sozlamalar fayliga ishora qiladi va qurilish paytida yuklanadi. Quyidagi misolda Page bog‘liqliklarni paketlaydi, S3 esa jsDelivr dan `icode` ning belgilangan versiyasini yuklaydi. Agar Page ham xuddi shunday tasvirlashdan foydalansa, eksport obyektiga `page: { importmap }` qo‘shing.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` kalitlari modullarni aniq moslashtirishi yoki `/` bilan tugaydigan paket prefiksi orqali quyi yo‘llarni moslashtirishi mumkin. Prefiks tasvirlarining qiymatlari ham `/` bilan tugashi kerak. Tasvirlash ko‘rsatilmaganda mahalliy bog‘liqliklar paketlanadi. App bog‘liqliklarni doimo paketlaydi.
- Standart holatda fayllar faqat diskka yoziladi. Qurilish paytida yuklash uchun JS sozlamasidagi `s3` ga `async upload(key, buf, mime)` funksiyasini qo‘shing. `buf` ni `prefix + key` ga mos obyektning o‘ziga yozing va Content-Type ni `mime` qilib belgilang. Quruvchi yuklash tugashini kutadi; muvaffaqiyatsizlik yuz bersa, istisno tashlash kerak. Qaytarilgan qiymat nomlashda ishtirok etmaydi.
- Resurs nomi yakuniy kontentning xeshidan hosil qilinadi. Quruvchi avval havola qilingan fayllarni ishlov beradi, so‘ngra havolalarni qayta yozib, yuqori darajadagi fayllarning xeshini hisoblaydi. Bo‘laklar halqani hosil qilsa, qurilish muvaffaqiyatsiz tugaydi va havolalar zanjiri ko‘rsatiladi.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` yoki `-c` sayt sozlamalar faylini belgilaydi; standart ravishda `site/site.nt` o‘qiladi.
- `--preview` qurilishdan keyin oldindan ko‘rib chiqish xizmatini ishga tushiradi; tinglanadigan manzil `preview.host` va `preview.port` orqali belgilanadi.

### `i18n`

Katalogdagi barcha komponent matnlarini skanerlab, ishlab chiqish holati uchun komponent modullari bo'yicha yoki ishlab chiqarish holati uchun kontent xeshlari asosida jamlanma til paketlarini kompilyatsiya qiladi.

- `--dir`: skanerlanadigan kataloglar massiv, standart qiymat — `['ui']`
- `--from`: qaytish uchun manba til kodi, standart qiymat — `zh`
- `--mode`: kompilyatsiya rejimi, `prod` va `dev` ni qo'llab-quvvatlaydi, standart qiymat — `prod`
- `--suffix`: ishlab chiqarish paketi fayl nomining kengaytmasi; bo'sh qatramga o'rilganda shunchaki xeshli nom chiqariladi, standart qiymat — `.js`
- `--out`: mahalliy chiqish katalogi, standart qiymat — `dist/i18n`
- `--s3`: ishlab chiqarish til paketlarini obyekt saqlash tizimiga yuklaydi va qaytarilgan havolalarni `lang_map` ga yozadi, standart qiymat — `false`
- `--tran`: kompilyatsiyadan oldin `tran` orqali matnlarni tarjima qiladi, standart qiymat — `false`
- `--include-demo`: `demo` katalogidagi matnlarni qo'shish-qo'shmaslik, standart qiymat — `false`

### `tran`

Avval [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) yordamida bir qatlamli `.nt` sintaksisi va interpolatsiya o'zgaruvchilarini tekshiradi, so'ng [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) orqali matnlar hamda hujjatlarni tarjima qiladi.

- `--dir`: tarjima qilish kerak bo'lgan kataloglar massiv; bo'sh bo'lib, `i18n.nt` mavjud bo'lsa, konfiguratsiya fayli qoidalariga muvofiq bajariladi
- `-c, --conf`: vazifa konfiguratsiya fayli yo'lini belgilaydi
- `--from`: manba til kodi, standart qiymat — `zh`
- `-t, --to`: maqsad til kodlari massivini belgilaydi; vergul bilan ajratilgan yoki takroran uzatilgan qiymatlarni qo'llab-quvvatlaydi
- `--api-conf`: model interfeysi konfiguratsiya fayli yo'li (standartda `I18N_API_CONF` yoki tizim konfiguratsiyasi katalogidagi `i18n.site/api.nt` o'qiladi)
- `-j, --jobs`: global tarjima bir vaqtda bajarilishlari sonining yuqori chegarasi
- `--theirs`: Git to'qnashuv belgilari mavjud bo'lsa, birlashtirilgan tomonni ustun qo'yadi, standart qiymat — `false`
- `--purge`: maqsad katalogdagi tarjima keshini tozalab chiqadi; tarjima interfeysiga so'rov yubormaydi, standart qiymat — `false`
- `--check`: tarjimadan oldin `.nt` strukturasi tekshiruvi bajariladi; `--no-check` yordamida o'tkazib yuborish mumkin, standart qiymat — `true`
- `--plain`: tarjima jarayoni chiqishini majburiy ravishda qatorma-qator ko'rsatadi; standartda terminalda progress paneli avtomatik yangilanadi, standart qiymat — `false`
- `--quiet`: tarjima jarayonining real vaqtdagi chiqishini o'chiradi, standart qiymat — `false`
- `--retry`：ayrim fayllar muvaffaqiyatsiz bo‘lganda avtomatik qayta yuborish soni, standart qiymat `3`

## Dasturlash interfeysi

Har bir quyi buyruq moduli `@webc.site/cli/cmd/` da joylashgan; standart eksport funksiyasi opsiyalar obyektini yoki pozitsiya boʻyicha argumentlarni qabul qiladi, parametr nomlari mos buyruq qatori opsiyalarining snake_case shaklida boʻladi.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` — komponent papkasini yaratadi va uning mutlaq yoʻlini qaytaradi.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` — standart holatda `comp` boʻsh, `port` `3000`, `host` esa `127.0.0.1`. `{ web, url }` ni qaytaradi; butun sayt rejimida normallashtirilgan `conf` ham kiradi.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — standart chiqish yoʻli `dist/dl`. `{ out_dir, comp_li, manifest }` ni qaytaradi.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — standart holatda `dist/dl` ni oʻqiydi va `dist/pub` ga chiqaradi; paket nomi `@webc.site/ui`. `{ out_dir, name, version, comp_li }` ni qaytaradi.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` — standart manba `@webc.site/ui`, chiqish yoʻli esa `src/ui`. `fetchFn` tarmoq soʻrovlarini almashtirishi mumkin, `cdn_li` esa CDN hostlari roʻyxatini belgilaydi. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` ni qaytaradi.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` — standart holatda `['ui']` skanerlanadi, rejim `prod`, chiqish yoʻli esa `dist/i18n`. `{ manifest, lang_map, asset_li, diag_li }` ni qaytaradi.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` rost boʻlsa, `{ cleared }` qaytariladi; aks holda SDK tarjima natijalari qaytariladi. `on_progress(ev)` progress hodisalarini qabul qiladi; hodisa maydonlariga `kind`, `done`, `total`, `hit`, `fail`, `out` va `msg` kiradi. Modul shuningdek progressni render qilish qaytaruvchisini qaytaruvchi `progressRender(plain, out)` funksiyasini ham eksport qiladi.
- `cmd/site.js`: `site(cwd)` tarjima qaytaruvchisi va komponentlarni joylashtirish qaytaruvchisi sozlangan sayt qurish vazifasini qaytaradi; undan keyin zanjirli tarzda sozlamalarni belgilab, `build()` ni chaqirish mumkin.

Opsiyalarning standart qiymatlari `@webc.site/cli/const.js` da jamlangan: `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` va `DEFAULT_RETRY`.

## Konfiguratsiya fayllari

### Tarjima vazifasi konfiguratsiyasi `i18n.nt`

`webc tran` bajarilganda va `--dir` belgilanmaganida, ish katalogida `i18n.nt` qidiriladi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skanerlanadigan `i18n` katalogi yo'li yoki shablon
- `from`: manba til kodi
- `to`: maqsad til kodlari ro'yxati; ko'rsatilmaganda, qo'llab-quvvatlanadigan barcha tillarga tarjima qilinadi

Model interfeysi konfiguratsiyasi `api.nt`, terminlar lug'ati `i18n.term.nt` va tarjima kesh mexanizmi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) tomonidan birlashtirilgan holda boshqariladi.

### Obyekt saqlash tizimiga yuklash uchun atrof-muhit o'zgaruvchilari

`webc i18n --s3` komandasini ishga tushirganda, til paketlari [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) orqali kontent xeshi asosida yuklanadi; `--suffix` kengaytmali yoki kengaytmasiz obyektga yozilishini belgilaydi.
