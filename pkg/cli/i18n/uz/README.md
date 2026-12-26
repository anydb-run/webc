# @webc.site/cli

`webc` komanda qatori dasturi; komponent qoliplarini yaratish, issiq yangilanish sozlash, ikki bosqichli mustaqil veb-komponent qurilishi, Git va nisbiy yo'l simvolik havolalari orqali komponentlarni sinxronlash, ko'p tilli tarjima kompilyatsiyasi hamda statik namoyish saytlarini qurishni boshqaradi.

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

Mustaqil komponentlarni ikki bosqichda qurish yoki ota katalogdagi `webc` omboridan simvolik havola komponentlarni sinxronlash.

```sh
# 1-bosqich: ui/ ni o'qiladigan, nisbiy yo'lli, npm'dan mustaqil yuklab olinadigan komponentlarga (dist/dl) kompilyatsiya qilish
webc dl

# 2-bosqich: dist/dl dan CDN/npm uchun chop etilishiga mo'ljallangan siqilgan va onlayn URL import qobiliyatiga ega mahsulotlarni (dist/pub) generatsiya qilish
webc pub

# Ota katalogda ../webc'ni klonlab yoki yangilash, loyiha havolalarini skanerlab komponentlar va ularning o'tkaziladigan bog'liqlarini ext/webc ga simvolik havola qilish
webc add

# Belgilangan komponentlarni aniq simvolik havola qilish yoki git pull'dan o'tkazib yuborib mahalliy ombordan foydalanish
webc add Copy --no-pull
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

Birinchi harf skelet turini belgilaydi. Mavjud katalog ustiga yozilmaydi.

- `webc new motionCurve` kichik jemi nomlash qoidasidan foydalanadi, toza skript kirish nuqtasi `_.js` va nashr etilishi kechiktirilgan `i18n/<from>/README.md` fayllarini yaratadi.
- `webc new Alert` katta jemi nomlash qoidasidan foydalanadi, komponent kirish nuqtasi, uslub, tushuntirish hujjati, komponent atamasi va mustaqil namoyishni yaratadi.

- <name>: Majburiy joylashuv parametri, komponent nomi
- --ui-dir: Komponentlar kutubxonasining ildiz katalogi, standart qiymati `ui`
- --from: Manba til kodi, standart qiymati `zh`
- `--cat`：`site/compGroup.js` ga yoziladigan toifa nomi (kichik qam'el katak; standart `cat_js`)

### `check`

Uslub birliklarini tekshirish, ombor statik me'yorlar nazorati, `ext/webc` yumshoq havola tekshiruvi (mavjud bo'lganda ota katalog `../webc/ui` bo'yicha tekshiriladi) va `knip` bitta jarayonda bajariladi. Xatolik bo'lganda noldan farqli holat kodida chiqiladi.

### `dev [comp]`

Bitta komponentni izolyatsiyalab xatolarni tuzatish yoki namoyish sayti ishlab chiqish serverini ishga tushirish.

- `[comp]`：ixtiyoriy komponent nomi, kўrsatilmaganida butun sayt namoyish xizmati ishga tushiriladi
- `--ui-dir`：komponentlar kutubxonasining ildiz katalogi, standart — `ui`
- `--site-dir`: sayt manbaviy kodi katalogi, standart qiymat — `site`
- `--conf, -c`: sayt konfiguratsiya faylining yo‘li; standart ravishda `<site-dir>/site.nt` o‘qiladi
- `--from`：manba til kodi, standart — `zh`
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

### `add [comp..]`

Mehmon loyiha ota katalogida `webc` omborini avtomatik ravishda klonlab yoki tezlashtirilgan tortib olish (standart `../webc`) amalga oshiriladi, loyiha manba kod va `site.nt`da yoqilgan ichki ko'rinishlar skanerlanadi, so'ngra kerakli komponentlar va ularning o'tkaziladigan bog'liqlari nisbiy yo'l orqali `ext/webc` ga simvolik havola qilinadi. Ish o'rinishida topshirilmagan o'zgarishlar mavjud yoki oflayn rejimda bo'lsa, mahalliy nusxa saqlanib qoladi va simvolik havola sinxronlashtirishi davom etadi.

- `[comp..]`: ixtiyoriy joylashgan argument; kiritilmasa loyiha havolalari avtomatik skanerlanadi, kiritilsa berilgan komponentlar va ularning o'tkaziladigan bog'liqlari uchun simvolik havolalar yaratiladi
- `--ext, --out`: maqsad tashqi komponent katalogi, standart `ext/webc`
- `--from`: bevosita mahalliy `ui` katalogini belgilash, `git clone` va `git pull`'dan o'tkazib yuborish
- `--repo`: `webc`'ni klonlashda ishlatiladigan Git ombor manzili, standart `https://atomgit.com/anydb/webc.git`
- `--site-dir`: yoqilgan ichki ko'rinishlarni skanerlash uchun sayt sozlamalari va kirish katalogi, standart `site`
- `--pull` / `--no-pull`: ota katalogda `webc` ombori allaqachon mavjud bo'lsa `git pull` bajariladimi, standart `true`
- `--list`: simvolik havola qilingan komponentlar va ularning holatini ro'yxatga olish
- `--check`: asosiz, xatoli yoki to'qnashuvli simvolik havolalar mavjudligini tekshirish, anomaliya paytida nollardan farqlangan holat kodida chiqish
- `--prune`: loyiha manba kodida yoki o'tkaziladigan bog'liqlarda allaqachon havola qilinmayotgan simvolik havolalarni tozalash

Ko'p tilli komponentlar nisbiy import orqali `$i18n/_.js` ga bog'liq bo'ladi. `webc dl` komponent kirish nuqtasi, kirish nuqtasi tomonidan havola qilingan yordamchi JS modullar va `default.js`dagi `$i18n` makrolarini kompilyatsiya qiladi. `webc add` ushbu modul va uning o'tkaziladigan bog'liqlarini avtomatik ravishda bog'laydi; alohida bog'lashda `webc add '$i18n'` ishlatiladi, CDN'ga joylashtirilgandan so'ng mos ravishda `$i18n.js` bo'ladi.

### `site [mode]`

Qurilish rejimini tanlash uchun `webc site app`, `webc site page` yoki `webc site s3` dan foydalaning. Parametr ko‘rsatilmaganda `page` rejimi qo‘llanadi. Repozitoriyda `webc site` o‘rniga `bun site` dan foydalanish mumkin.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` mobil WebView uchun mos keladi. Kirish nuqtasi `#/zh/doc/dev` shaklidagi yo‘l orqali belgilanadi. Sahifa ma’lumotlari, namoyishlar, atamalar va kodga bog‘liqliklarning barchasi bitta JS fayliga jamlanadi. Uslublar paket ichiga integratsiya qilinadi va tizim shriftlaridan foydalaniladi. Biznes interfeyslarini baribir ilova ta’minlaydi.
- `page` butun `page/` katalogini sayt ildiziga nashr etadi. Server `/zh/doc/dev` manzilini `/zh/doc/dev.html` ga xaritalashi lozim. Sayt ichidagi havolalar JSON ni kerak bo'lganda yuklaydi. 404, RSS, saytni xaritalash, ikonkalar va `/c/` komponent to'plamlari saqlanadi.
- `s3` faqat xotirada quriladi. Resurs domeni hash-resurslar va `<hash>.md` matnini taqdim etadi, asosiy sayt esa veb-sahifalar, indeks va sayt xaritalarini taqdim etadi. Resurs domeni asosiy saytga xar-sahob oʻqish uchun ruxsat berishi kerak. Bosh sahifa `index.html` dan foydalanadi, boshqa sahifalar toʻgʻridan-toʻgʻri `zh`, `zh/doc/dev` kabi obyekti kalitlari orqali ishlatiladi. Eski `/zh/` havolasi 301 orqali `/zh` ga yoʻnaltiriladi, soʻrov parametrlari saqlanib qoladi.

Ikkala onlayn rejim ham sayt ildiz katalogida [llms.txt](https://llmstxt.org/) va `sitemap.xml` nashr etadi. Model `/llms.txt` dan tilni tanlaydi, so'ngra `/zh/llms.txt` dan mos Markdown matnini qidiradi. Qidiruv tizimlari faqat `/sitemap.xml` ni topshirishi yetarli — u har bir til uchun gzip bo'g'inlarini ro'yxatga oladi. `page` matn manzili `/zh/doc/dev.md` ko'rinishida bo'ladi, `s3` matn manzili `s3.prefix` va fayl nomi dan iborat bo'ladi. Matnlarni ochiq o'qish mumkinligiga ishonch hosil qiling.

Nashr sozlamalarini `site/site.nt` fayliga yozing; undagi `url` me'yoriy manzillarni va indeksdagi mutlaq havolalarni yaratish uchun ishlatiladi.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` `page` va `app` uchun chiqish ildiz katalogini belgilaydi. `from` sahifalarni skanlash va tarjima qilishda ishlatiladigan manba tilini belgilaydi.
- `lang.default` — tashrif buyuruvchi tili mos kelmasa ishlatiladigan til, standarti `en`, sayt tomonidan qo'llab-quvvatlanadigan til bo'lishi shart; `lang.order` — til menyusidagi ustuvorlik tartibini belgilaydi.
- Nashr etilgan sahifaning tarjimasi yetishmasa, bo'sh bo'lsa yoki taslak sifatida belgilanmasa, qurilish barcha yetishuvchi qismlarni bir marta ro'yxatga oladi va oxirgi nashr katalogini saqlab qoladi.
- `page.prefix` resurslar yo‘lini belgilaydi; standart qiymat `/a/`. Uni `/static/` ga o‘zgartirganda resurslar `page/static/` ichiga ham yoziladi.
- `s3.prefix` ga alohida resurs domeni va yo‘lini kiriting. Joylashdan oldin namuna domenini almashtiring. `s3.extensionless` ni `false` qilish turli fayllarning asl kengaytmalarini saqlab qoladi.
- `page` da `cdn_out` ni sozlab, alohida resurs chiqish katalogini belgilash mumkin. Chiqish katalogi ish katalogiga nisbatan hal qilinadi, qurilish paytida tozalanadi, shuning uchun ixtisoslashtirilgan katalogdan foydalaning.
- Yuqori darajada `tran: true` ni o'rnatsangiz, mahalliy qurilishdan oldin inkremental tarjima o'tkaziladi. S3 rejimi faqat mavjud tarjimalarni o'qiydi.

`publish.js` va `site.nt` bir xil katalogda joylashgan bo'lib, build jarayonida yuklanadi. Pastdagi misalda Page bog'liqliklarni paketlaydi, S3 esa `lang` ning belgilangan versiyasini jsDelivr dan yuklaydi. Agar Page ham xuddi shunday xaritada foydalansa, eksport obyekti ichiga `page: { importmap }` qo'shing.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` kalitlari modullarni aniq moslashtirishi yoki `/` bilan tugaydigan paket prefiksi orqali quyi yo‘llarni moslashtirishi mumkin. Prefiks tasvirlarining qiymatlari ham `/` bilan tugashi kerak. Tasvirlash ko‘rsatilmaganda mahalliy bog‘liqliklar paketlanadi. App bog‘liqliklarni doimo paketlaydi.
- `publish.js` da `s3.publish(assets, pages)` sozlanadi. Buildchi to'liq ro'yxatni xotirada jamlaydi va nashr callbackining tugashini kutadi. Ikkala obyektlar to'plami ham yo'l kalit, `[Buffer, MIME turi]` qiymat sifatida ishlatiladi. Callback sozlanmagan bo'lsa, faqat build bajariladi.
- S3 turlar bo'yicha HTML generatsiya qilib siqadi. Sahifalar statik `/B.js` orqali uslublar, import xaritalari va biznes skriptlarini yuklaydi. Ko'p tilli havolalar sayt xaritasiga yoziladi.
- Нашр қилишда объект турига қараб `Content-Type` ни белгиланг. Аввал хэшланган ресурсларни юкланг. Биринчи интеграцияда аввал `B.js` ни, сўнг оддий саҳифалар ва бош саҳифани ёзинг. Кейинги нашрларда бош саҳифадан кейин `B.js` ни алмаштиринг. `/B.js` учун `Cache-Control: no-store` ни белгиланг ва CDN ва сервис воркер тредларининг кэшни ўтказиб юборишини таъминланг.
- `webc site s3 --preview` sahifalar va statik resurslarni to'g'ridan-to'g'ri xotiradan taqdim etadi, nashr callbackini o'tkazib yuboradi. Ildiz yo'ldan boshqa, oxiri tike bilan tugaydigan manzillar 301 orqali tikesiz manzilga yo'naltiriladi va so'rov parametrlari saqlanib qoladi.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, ko'rsatilmaganda `comp` bo'sh, `port` — `3000`, `host` — `127.0.0.1`. `{ web, url }` qaytaradi, butun sayt rejimida me'yorga keltirilgan `conf` ham qo'shiladi.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — standart chiqish yoʻli `dist/dl`. `{ out_dir, comp_li, manifest }` ni qaytaradi.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — standart holatda `dist/dl` ni oʻqiydi va `dist/pub` ga chiqaradi; paket nomi `@webc.site/ui`. `{ out_dir, name, version, comp_li }` ni qaytaradi.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` — ota katalogdagi `webc` omborini klonlab yoki tortib olib komponentlar va o'tkaziladigan bog'liqlarni nisbiy yo'l orqali simvolik havola qiladi, `{ created, skipped, repo, action }` qaytaradi; shuningdek `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` va holat doimiy `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN` eksport qilinadi.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` — standart holatda `['ui']` skanerlanadi, rejim `prod`, chiqish yoʻli esa `dist/i18n`. `{ manifest, lang_map, asset_li, diag_li }` ni qaytaradi.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` rost boʻlsa, `{ cleared }` qaytariladi; aks holda SDK tarjima natijalari qaytariladi. `on_progress(ev)` progress hodisalarini qabul qiladi; hodisa maydonlariga `kind`, `done`, `total`, `hit`, `fail`, `out` va `msg` kiradi. Modul shuningdek progressni render qilish qaytaruvchisini qaytaruvchi `progressRender(plain, out)` funksiyasini ham eksport qiladi.
- `cmd/site.js`: `site(cwd)` tarjima qaytaruvchisi va komponentlarni joylashtirish qaytaruvchisi sozlangan sayt qurish vazifasini qaytaradi; undan keyin zanjirli tarzda sozlamalarni belgilab, `build()` ni chaqirish mumkin.

Variantlar standart qiymatlari `@webc.site/cli/const.js` da jamlangan, ularga `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` va `DEFAULT_RETRY` kiradi.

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
