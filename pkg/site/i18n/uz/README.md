# Сайтни қуриш интерфейси

Сайт конфигурацияси, Markdown ҳужжатлари, компонентлар демонстрациялари ва очиқ ресурсларни жойлаштириш мумкин бўлган статик сайтга қуриб чиқариш, шунингдек, зарурат бўйича юкланадиган интерактив ороллар, тил пакетлари, сайт харитаси ва иконкаларни ҳам чиқариш. `page`, `app` ва `s3` режимларини қўллаб-қувватлайди.

`@webc.site/site` дан `init` ни импорт қилиб, лойиҳанинг илдиз каталогини узатиш керак. Ҳар бир `init(cwd)` мустақил вазифа яратади. Зарурат бўйича `setXxx` ни чақириб, сўнг `await job.build()` ни ижро этиш керак. Демак, `site/site.nt` ўқилади ва қуриш режими `page` бўлади. Барча созлаш усуллари жорий вазифани қайтаради, шунинг учун уларни занжирсимон чақириш мумкин.

## Ишлатиш

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) дан олинган:

```js
import { init } from '@webc.site/site'

// Таржима ва тарихни ёзишни ижро этмасдан, статик саҳифа чиқармаларини қуриш
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Вазифа усуллари

### Кириш маълумотлари ва қуриш режими

- `init(cwd = process.cwd())` мустақил қуриш вазифасини яратади.
- `setConf(path)` сайт конфигурацияси файлини белгилайди; кўрсатилмаса, `site/site.nt` ўқилади.
- `setSiteDir(dir)` сайт каталогини белгилайди; стандарт қиймати — `site`.
- `setUiDir(dir)` компонентлар каталогини белгилайди; кўрсатилмаса, конфигурациядаги `ui_dir` ёки `ui` ишлатилади.
- `setFromLang(lang)` манба тилни белгилайди; кўрсатилмаса, конфигурациядаги `from` ёки `zh` ишлатилади.
- `setMode(mode)` `page`, `app` ёки `s3` режимини танлайди; стандарт қиймати — `page`.
- `setOut(dir)` чиқаришнинг илдиз каталогини белгилайди; кўрсатилмаса, конфигурациядаги `out` ишлатилади. Ҳақиқий чиқариш `<out>/<mode>` да жойлашади, `s3` учун эса унинг ичидаги `www` папкасида ҳам чиқарилади. Қуриш жараёни жорий режимнинг чиқариш каталогини тозалайди.
- `setCacheDir(dir)` кэшнинг илдиз каталогини белгилайди; стандарт қиймати — `.cache/webc-site`.
- `setExt(ext)` саҳифа йўналиши учун кенгайтмани белгилайди; стандарт қиймати — бўш қатор. `app` режимида кенгайтма ҳеч қачон қўшилмайди.
- `setImportmap(enable = true)` конфигурациядаги импорт харитасидан фойдаланишни назорат қилади; стандарт равишда фаол.
- `setExtensionless(enable)` статик ресурсларнинг сўнгги қисмини кўрсатмасликни назорат қилади; кўрсатилмаса, конфигурациядаги қиймат ишлатилади. `s3` режимида бу функция стандарт равишда фаол.
- `setTran(enable)` қуришдан олдин таржима қайтарувчисини чақиришни назорат қилади; кўрсатилмаса, конфигурациядаги `tran` ишлатилади.
- `setWriteHistory(enable = true)` саҳифа тарихини ёзишни назорат қилади; ўчирилганда фақат мавжуд тарих ўқилади.

### Статик ресурслар

- `setCdnOut(dir)` ресурслар чиқариш каталогини белгилайди.
- `setCdnPrefix(prefix)` ресурслар манзилининг префиксини белгилайди ва охирига қиял чизиқни қўшади.
- `setSuffix(suffix)` ягона сўнгги қисмни белгилайди. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ва `setBinSuffix` мос ресурслар турлари учун алоҳида қўшимча қийматларни белгилайди.
- `setEmit(emit)` ресурсларни ёзишни ўзлаштириб беради. `emit(buf, kind, ext, hash)` ресурслар мазмуни, тур рақами, кенгайтма ва мазмун хэш қабул қилади ҳамда ресурслар калитини қайтаради. Кўрсатилмаса, ресурслар каталогига ёзилади; `s3` режимида эса `upload(key, buf, mime)` ҳам чақирилади.
- `setConcurrency(n = 16)` ресурсларни параллел ёзиш сонини белгилайди.

### Кўриб чиқиш ва қайтарувчилар

- `setPreview(enable)` қуришдан кейин маҳаллий кўриб чиқиш хизматини ишга туширади.
- `setHost(host)` ва `setPort(port)` кўриб чиқиш хизмати тинглайдиган манзил ва портни белгилайди; кўрсатилмаса, конфигурациядаги `preview.host` ва `preview.port` ишлатилади.
- `setTranslate(translate)` таржима функциясини рўйхатга олади. Таржима фаол бўлганда, қуришдан олдин `translate(conf)` чақирилади.
- `setPublish(publish)` компонентларни жойлаштириш функциясини рўйхатга олади. `page` режимида `publish(conf, cacheDir, version)` чақирилади.

## Қуриш натижалари

`await job.build()` жорий қуришнинг қуйидаги хулосасини қайтаради:

- `mode`: жорий қуриш режими.
- `out_dir` ва `cdn_out_dir`: сайтнинг илдиз каталоги ҳамда статик ресурслар каталогининг мутлақ йўллари.
- `comp_li`: қуришда иштирок этган компонентлар номлари рўйхати.
- `lang_li`: қурилган тиллар рўйхати.
- `route_li`: саҳифа чиқармалари йўллари рўйхати; тил префикслари кўрсатилмайди.
- `lang_hash_li`: ҳар бир тил учун `[i18n_hash, data_hash]` ресурслар хэшлари рўйхати.
- `pfx_li`: `[asset, data, i18n, font]` тўрт турдаги ресурслар префикслари.
- `font_math_key`: формулалар сақланган саҳифалар учун ишлатиладиган математика шрифти манзили; формулалар бўлмаса, бўш қатор.
- `emit_cnt` ва `dedup_cnt`: ёзилган ҳамда дубликатлардан тозаланган ресурслар сони.
- `page_count`: стандартлаштирилган саҳифалар сони; тил нусхалари ва йўналтириш саҳифалари ҳисобга олинмайди.
- `any_math`: математика шрифтини юклашни талаб қиладиган саҳифалар мавжудлиги.
- `favicon_generated`: жорий қуришда сайт иконкаси қайта яратилганлиги.
- Кўриб чиқиш фаол қилинганда, қўшимча равишда `url` ва `server` қайтарилади; хизматни `server.stop()` орқали тўхтатиш мумкин.

## Сайт конфигурацияси

Стандарт конфигурация `site/site.nt` дан олинади. Асосий майдонлар:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` — сайтнинг илдиз манзили; `name` ва `author` саҳифа метамалиматлари учун ишлатилади.
- `from`, `out`, `ui_dir` ва `ext` қуриш учун стандарт қийматларни таъминлайди ва вазифа усуллари орқали ўзгартирилиши мумкин.
- `pug`, `view`, `i18n`, `entry`, `history` ва `public` сайт каталогига ёки лойиҳа илдизига нисбатан жойлашувлардир.
- `doc_comp` Markdown ҳужжатларида ишлатиладиган компонентларни белгилайди; стандарт қийматлар — `Code`, `H1`, `Md` ва `O`.
- `css` умумий услублар рўйхати; `app` режимида у эътиборга олинмайди.
- `math.font` — formulalar sahadasi yuklanishida ishlatiladigan shrift stillari jadvali; `md` esa hujjat havolalari, mazmun ro‘yxati va rasmlarning asosiy manzili hamda tashqi havolalarning yangi oynada ochilish xatti-harakatini boshqaradi.
- `favicon` sayt ikonkasining manba fayli, fon rangi, bo‘shliq, nomi va mavzu rangini boshqaradi; `app` rejimida ikonkalar yaratilmaydi.
- `preview.host` va `preview.port` — oldindan ko‘rib chiqish xizmatining standart qiymatlari.
- `not_found.view` 404 sahifasining ko‘rinishini belgilaydi; ko‘rsatilmaganda `pug/404.pug` faylining mavjudligi tekshiriladi.

### Maqsadli konfiguratsiya va nashr etish

`page`, `app` va `s3` bo‘limlari tegishli rejimlar konfiguratsiyasini ustidan yozadi; `publish` ko‘rsatgan JS moduli standart ravishda `{ page, app, s3 }` obyektini eksport qilib, uni tegishli maqsadli konfiguratsiyaga birlashtiradi.

- `prefix` statik resurslar manzillari prefiksini belgilaydi; `page` uchun standart qiymat `/a/`, `s3` uchun esa sayt bilan boshqa domenga mansub manzil ko‘rsatilishi shart.
- `cdn_out` statik resurslarning chiqish katalogini, `suffix` resurslar kengaytmasini, `ext` esa sahifa yo‘llari kengaytmasini belgilaydi.
- `extensionless` resurslar kengaytmasini tashlab yuborish yoki qoldirishni boshqaradi.
- `importmap` tashqi bog‘liqliklar xaritasini belgilaydi. Nomlar ham, manzillar ham yoki `/` bilan tugashi, yoki hech biri `/` bilan tugamasligi kerak. `app` rejimida barcha bog‘liqliklar oldindan yig‘ilishi shart; import xaritasi saqlanib qolishi mumkin emas.
- `s3.upload` resurs kaliti, mazmuni va MIME turini qabul qilib, statik resurslarni yuklash uchun ishlatiladi; ko‘rsatilmaganda ular faqat mahalliy katalogga yoziladi.

### Navigatsiya va yo‘llar

`nav` navigatsiya elementlarini belgilaydi; har bir element `key`, `href` va ixtiyoriy `match` maydonlarini o‘z ichiga oladi. `key` tarjima kalitiga, `href` maqsadli sahifaning chiqish yo‘liga mos, `match` esa joriy elementning ajratib ko‘rsatilishini aniqlash uchun ishlatiladi.

`route` sahifalarning manbasi va chiqishini belgilaydi; har bir element maydonlari quyidagicha:

- `src`: manba fayl shabloni; `{lang}`, `{name}` va `{path}` o‘rinbosarlarini qo‘llab-quvvatlaydi. Ko‘rsatilmaganda faqat chiqishi mavjud sahifa deb hisoblanadi.
- `out`: chiqish yo‘li shabloni; `src` da ishlatilgan xuddi shu o‘rinbosarlardan foydalanish mumkin.
- `view`: renderlanadigan ko‘rinish nomi, standart qiymat — `doc`.
- `ignore`: e’tiborga olinmaydigan fayl nomlari yoki nisbiy yo‘llar ro‘yxati.
- `rss`: `true` qilib belgilanganda standart RSS qo‘shiladi; kanal nomini ham ko‘rsatish mumkin.
- `back`: qaytish maqsadi; `out`, tarjima kaliti `label` va `mode` (`all` yoki `mob`) ni o‘z ichiga oladi.
- `href_base`, `dir_base`, `img_base`: hujjat havolalari, mazmun ro‘yxati va rasmlar asosiy manzillarini ustidan yozadi.
- `ext_blank`: tashqi havolalarning yangi oynada ochilishini ustidan yozadi.

Frontmatter da `publish: false` ko‘rsatilgan Markdown sahifalar tashlab yuboriladi. Sahifalar chiqish yo‘llari bo‘yicha barqaror tartibda joylashtiriladi; bir xil chiqish uchun faqat birinchi mos keluvchi manba saqlanib qoladi.

## Ochiq fayllar

Loyiha ildiz katalogidagi `public/` saytning ildiz yo‘liga mos keladi. Ishlab chiqishda fayllar Rsbuild tomonidan bevosita taqdim etiladi; `page` va `s3` qurilishida ular sayt ildiz katalogiga nusxalanadi. Oflayn `app` bu fayllarni o‘z ichiga olmaydi.

- Sayt ikonkasi standart ravishda `site/logo.svg` dan o‘qiladi; `favicon.src` orqali sayt konfiguratsiya fayliga nisbatan yo‘l ko‘rsatish mumkin. Qurilishda manba fayl o‘zgarishsiz `public/favicon.svg` sifatida nusxalanadi, hamda `favicon.ico`, PNG va ilova manifesti yaratiladi. Brauzer belgi paneli ikonkasini `/favicon.ico` dan o‘qiydi.
- Ishlab chiqish serveri ikonka manba fayllarini kuzatib turadi. Saqlangach, ikonkalar avtomatik qayta yaratilib, sahifaga yangilanish bildiriladi. Agar SVG vaqtincha tahlil qilinmasa, avvalgi ikonka saqlanib qoladi; tuzatilgach yangilash davom ettiriladi.
- Ilova manifesti 192 va 512 piksellik o‘lchamlar uchun shaffof hamda kesish mumkin bo‘lgan ikonkalarni taqdim etadi. Kesish mumkin bo‘lgan ikonkalar va Apple tegish ekran ikonkalari `favicon.bg` ni fon rangi sifatida ishlatadi. `favicon.pad` 64 birlikli kanvastagi bir tomon bo‘shlig‘ini bildiradi; standart qiymat — 12. Kesish mumkin bo‘lgan ikonkada kamida 14 bo‘shliq qoldirilishi kerak, shunda to‘rtburchak naqshning to‘rt burchagi ham [doiraviy xavfsizlik zonasida](https://www.w3.org/TR/appmanifest/#icon-masks) qoladi.
- Ikonka manba fayllari, sayt konfiguratsiyasi va qo‘lda saqlanadigan ochiq fayllarni topshiring. `public/` ichida avtomatik yaratilgan ikonkalar va ilova manifestini topshirish shart emas; ularning nomlari loyiha ildiz katalogidagi `.gitignore` da keltirilgan.
- Birinchi ishga tushirishda yetishmayotgan `robots.txt` yaratiladi, keyingi qo‘l kiritilgan o‘zgarishlar esa saqlanib qoladi. Domen o‘zgartirilganda undagi sayt xaritasi manzili ham sinxron yangilanishi kerak.
- Domen tasdiqlash fayllarini `public/` ga joylashtirish mumkin. Sayt xaritasi va RSS yo‘llar asosida avtomatik yaratiladi, qo‘lda saqlab turish shart emas.

## Yordamchi eksportlar

Yo‘l bo‘yicha import qilganda quyidagi qurilish yordamchi interfeyslari ham taqdim etiladi:

- `@webc.site/site/conf.js` dagi `confLoad(options)`: parametrlariga `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` kiradi; standartlashtirilgan sayt konfiguratsiyasini qaytaradi.
- `@webc.site/site/dev.js` standart ravishda ishlab chiqish serverini ishga tushirish funksiyasini eksport qiladi; parametrlariga `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host` kiradi.
- `@webc.site/site/route.js` dagi `routeScan(conf)`: `{ comp_li, lang_li, page_li }` ni qaytaradi.
- `@webc.site/site/public.js` dagi `publicCopy({ public_dir, out_dir, worker_file })` ochiq fayllarni nusxalab, Service Worker ni quradi; `faviconWatch(conf, cache_dir, reload)` esa ikonka manba fayllarini kuzatib turadi.
- `@webc.site/site/history.js` dagi `historyRead(csv_path)` sahifa tarixini o‘qiydi; `historySync(csv_path, item_li, cwd, now_iso?)` esa tarixni birlashtirib yozadi.
- [Komanda qatori vositasi](https://www.npmjs.com/package/@webc.site/cli) tarjima va komponentlarni nashr etish qaytish funksiyalari bilan oldindan sozlangan.
