# Сайтни қуриш интерфейси

Markdown hujjatlari va komponent namoyishlari koʻp tillik statik sayt yoki oflayn ilova shaklida quriladi. Onlayn sayt oldindan render qilingan sahifalar, talabga qarab yuklanadigan interaktiv komponentlar, modellar tomonidan oʻqiladigan hujjatlar indeksi va siqilgan sayt xaritalarini taqdim etadi.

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
- `setUiDir(dir)` komponentlar katalogini belgilaydi, standart qiymat `ui`.
- `setFromLang(lang)` манба тилни белгилайди; кўрсатилмаса, конфигурациядаги `from` ёки `zh` ишлатилади.
- `setMode(mode)` `page`, `app` ёки `s3` режимини танлайди; стандарт қиймати — `page`.
- `setOut(dir)` — `page` va `app` ning chiqish ildiz katalogini belgilaydi. Qurish paytida ma'lumotlar birinchi navbatda shu darajadagi vaqtinchalik katalogga yoziladi; sahifalar, resurslar va komponent paketlari butunlay yakunlanmaguncha `<out>/<mode>` almashtirilmaydi. Mustaqil resurslar katalogi ham birga almashtiriladi; almashtirish muvaffaqiyatsiz bo'lsa, avvalgi holatga qaytariladi. S3 rejimi chiqish katalogini yaratmaydi va tozalamaydi.
- `setCacheDir(dir)` кэшнинг илдиз каталогини белгилайди; стандарт қиймати — `.cache/webc-site`.
- `setImportmap(enable = true)` конфигурациядаги импорт харитасидан фойдаланишни назорат қилади; стандарт равишда фаол.
- `setExtensionless(enable)` статик ресурсларнинг сўнгги қисмини кўрсатмасликни назорат қилади; кўрсатилмаса, конфигурациядаги қиймат ишлатилади. `s3` режимида бу функция стандарт равишда фаол.
- `setTran(enable)` qurishdan oldin tarjima qaytarish funksiyasi chaqirilishini nazorat qiladi. S3 rejimi tarjimani standart holatda oʻtkazib yuboradi, boshqa rejimlar konfiguratsiyadagi `tran` qiymatini oʻqiydi.
- `setWriteHistory(enable = true)` sahifa tarixini yozishni nazorat qiladi. S3 rejimi tarixni doimiy faqat oʻqish uchun taqdim etadi.

### Статик ресурслар

- `setCdnOut(dir)` mahalliy qurilishda resurslar chiqish katalogini belgilaydi.
- `setCdnPrefix(prefix)` ресурслар манзилининг префиксини белгилайди ва охирига қиял чизиқни қўшади.
- `setSuffix(suffix)` ягона сўнгги қисмни белгилайди. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ва `setBinSuffix` мос ресурслар турлари учун алоҳида қўшимча қийматларни белгилайди.
- `setEmit(emit)` statik resurslarni yozishni moslashtirish imkonini beradi. Qaytarish funksiyasi `(buf, kind, ext, hash)` ni qabul qiladi va resurs kalitini qaytaradi. Markdown kalitlari `.md` qoʻshimchasini saqlab qolishi shart.
- `setS3Hooks(false)` tashqi nashriyotga ikki guruh obyekt o'tkazib beradi va sozlamadagi nashr qaytariuvlarini o'tkazib yuboradi.
- `setConcurrency(n = 16)` maxsus resurslarni yozish callbacklarining bir vaqtda bajarilish sonini cheklaydi. Ichki xotira va diskka yozish bevosita bajariladi.

### Кўриб чиқиш ва қайтарувчилар

- `setPreview(enable)` қуришдан кейин маҳаллий кўриб чиқиш хизматини ишга туширади.
- `setHost(host)` ва `setPort(port)` кўриб чиқиш хизмати тинглайдиган манзил ва портни белгилайди; кўрсатилмаса, конфигурациядаги `preview.host` ва `preview.port` ишлатилади.
- `setTranslate(translate)` таржима функциясини рўйхатга олади. Таржима фаол бўлганда, қуришдан олдин `translate(conf)` чақирилади.
- `setPublish(publish)` komponentlarni e'lon qilish funksiyasini ro'yxatga oladi. Faqat `page` komponent ko'rinishini yoqib qo'ygan bo'lsa va rasmiy komponentlar mavjud bo'lsa, `publish(conf, comp_li, version, dict_map)` chaqiriladi. Iltimos, ushbu vazifa uchun `conf.out_dir` manziliga yozing. `dict_map` komponent kataloglari bo'yicha tahlil qilingan lug'atlarni taqdim etadi.

## Tashqi e'lon qilish

`@webc.site/site` dan `release` ni import qiling. `const [url, compile] = release(cwd)` orqali sayt manzilini o'qing, resurs domenini moslashtirgach `await compile(cdn_prefix, progress)` ni chaqiring. Ixtiyoriy `progress` parametri bosqich nomini va miqdorini qabul qiladi.

Ikkala bosqich ham bir marta o'qilgan `site.nt` dan foydalanadi. Quruvchi `[assets, pages, lang_li]` ni qaytaradi, yuklab yuborishni chaqiruvchi tomon bajaradi, saytning chiqarish qaytarish funksiyasi esa atlanadi.

## Қуриш натижалари

Marshrutlash, namoyish va lug'atlar chiqarish doirasidan birgalikda foydalanadi. Namoyish sayti rasmiy komponentlar va sayt kirish nuqtasidan skanerlanadi, biznes sayti esa faqat sayt havolalari bo'ylab komponentlarni to'playdi. Qoralamaga bevosita yoki bilvosita havola qilinganda bog'liqlik zanjiri bildiriladi. Server tomonidagi renderlash va komponentlarni tarqatish bir xil lug'atlar to'plamidan foydalanadi. Ishlab chiqarish qurilishi kirish manba kodini to'g'ridan-to'g'ri paketlovchiga taqdim etadi, skriptlar va uslublar esa kirish bog'liqlik grafigidan o'qiladi. Faqat ishlab chiqish xizmati va `webc gen` `site/.gen` ga yozadi.

`page` va `s3` ikonkalar, statik fayllar va server treblari skriptlarini yaratish jarayonidan birgalikda foydalanadi. Statik fayllar konfiguratsiyadagi uslublar bilan birgalikda tekshiriladi, qoralama resurslariga yo'naltirilgan simvolik havolalar qurilishni to'xtatadi. Disk qurilishi oddiy statik fayllarni bevosita nusxalaydi, yaratilgan ikonkalar esa faqat chiqish katalogiga yoziladi. `page` komponent paketi xotiradagi yuklab o'lish ro'yxati va fayllardan bevosita foydalanadi. Oddiy biznes sayti komponentlar katalogi yoki namoyish kirish nuqtasini yaratmaydi. `app` sahifa ma'lumotlarini tilma-til serializatsiya qiladi, paketlash tugagach ma'lumotlarni oflayn skriptga parametr sifatida yozadi, bu paketlovchining butun sayt sahifalari ma'lumotlarini tahlil qilishini oldini oladi.

`await job.build()` жорий қуришнинг қуйидаги хулосасини қайтаради:

- `mode`: жорий қуриш режими.
- `page` va `app` `out_dir` hamda `cdn_out_dir` qiymatlarini qaytaradi.
- S3 rejimi `s3: [assets, pages]` ni qaytaradi. Ular mos ravishda alohida resurs domeniga va asosiy saytga tegishli bo'lib, `[Buffer, MIME turi, to'liq xulosa?]` obyekt kaliti bo'yicha saqlanadi. Ichki resurs yozgich chiqaruvchi tomon tomonidan qayta foydalanish uchun to'liq xulosani taqdim etadi, sahifalar va maxsus yozuv natijalarining xulosasini esa chiqaruvchi hisoblaydi. Bosh sahifa kaliti `index.html`, tillar bo'yicha bosh sahifalar va hujjatlar kalitlari `zh`, `zh/doc/dev` ko'rinishida bo'lib, turi `text/html; charset=utf-8` hisoblanadi.
- `comp_li`: қуришда иштирок этган компонентлар номлари рўйхати.
- `lang_li`: Til menu tartibi bo'yicha joylashtirilgan ushbu sayt tillari ro'yxati.
- `route_li`: саҳифа чиқармалари йўллари рўйхати; тил префикслари кўрсатилмайди.
- `lang_hash_li`: ҳар бир тил учун `[i18n_hash, data_hash]` ресурслар хэшлари рўйхати.
- `cdn_prefix` — skriptlar, ma'lumotlar, lug'atlar va shriftlar uchun umumiy resurs manzili prefiksi.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` — сайтнинг илдиз манзили; `name` ва `author` саҳифа метамалиматлари учун ишлатилади.
- `from` manba tilni belgilaydi. Quruvchi ushbu til katalogidan sahifalarni aniqlaydi, nashr holatini oʻqiydi va asl matnning oʻzgarish vaqtini yozib qoʻyadi.
- `lang.default` tashrif buyuruvchining mos til topilmaganda ishlatiladigan tilini belgilaydi; standart qiymat `en` bo‘lib, u sayt tillari ro‘yxatida bo‘lishi shart. Til prefiksi bo‘lmagan sahifaga kirilganda avval saqlangan tanlov, keyin brauzer tili, oxirida esa `lang.default` moslashtiriladi.
- `lang.order` ro‘yxatdagi tartibga ko‘ra yuqoriga qo‘yiladigan tillarni belgilaydi. Yuqoridagi misolda ingliz va oddiy xitoy tillari yuqoriga qo‘yiladi; bir xil til faqat bir marta ko‘rsatilishi mumkin, yoqilmagan tillar esa o‘tkazib yuboriladi.
- Qolgan tillar o‘z-o‘zidan mavjud tartibda joylanadi, sozlangan tillar esa kodlari bo‘yicha eng oxirida turadi. `lang.order` ko‘rsatilmaganda barcha tillar o‘z-o‘zidan belgilangan tartibda qoladi. Konstruktör tartiblangan `LANG_LI`ni bevosita hosil qiladi; bu tartib `lang.default`ni o‘zgartirmaydi.
- `out` chiqarish ildiz katalogini belgilaydi.
- `li` yozilish tartibiga ko‘ra yuqori paneldagi tashqi havolalarni sozlaydi. Kalit nomi kichik harf bilan boshlanadi va kichik harflar, raqamlar, tire hamda pastki chiziqni o‘z ichiga olishi mumkin; u [LinkMenu](https://webc.site/zh/ui/LinkMenu) ning ikonka sinfiga mos keladi. Qiymat to‘liq HTTP yoki HTTPS manzili bo‘lishi kerak. Bo‘sh qoldirilganda kirish nuqtasi yashiriladi, faqat bitta element bo‘lsa, havola bevosita ochiladi.
- Shablonlar, lugʻatlar, kirish nuqtalari va tarix mos ravishda sayt katalogi ostidagi `pug/`, `i18n/`, `entry/` va `history.csv` fayllarida joylashadi.
- `doc_comp` Markdown ҳужжатларида ишлатиладиган компонентларни белгилайди; стандарт қийматлар — `Code`, `H1`, `Md` ва `O`.
- `css` умумий услублар рўйхати; `app` режимида у эътиборга олинмайди.
- `math.font` — formulalar sahadasi yuklanishida ishlatiladigan shrift stillari jadvali; `md` esa hujjat havolalari, mazmun ro‘yxati va rasmlarning asosiy manzili hamda tashqi havolalarning yangi oynada ochilish xatti-harakatini boshqaradi.
- `favicon` sayt ikonkasining manba fayli, fon rangi, bo‘shliq, nomi va mavzu rangini boshqaradi; `app` rejimida ikonkalar yaratilmaydi.
- `preview.host` va `preview.port` — oldindan ko‘rib chiqish xizmatining standart qiymatlari.
- Standartda 404-sahifani ko‘rsatish uchun o‘z-o‘zidan mavjud `pug/404.pug` va `view/http404.js` ishlatiladi. Ularni mahalliy `site/pug/404.pug` yoki `site/view/http404.js` orqali almashtirish mumkin; shuningdek, `site.nt`da `not_found: false` deb belgilab, bu funksiyani o‘chirish mumkin.

### Maqsadli konfiguratsiya va nashr etish

`page`, `app`, `s3` boʻlimlari tegishli rejim konfiguratsiyalarini alohida qoplaydi; sayt katalogidagi `publish.js` standart boʻyicha `{ page, app, s3 }` obyektini eksport qiladi va u tegishli maqsad konfiguratsiyasiga birlashtiriladi.

- `prefix` statik resurslar manzillari prefiksini belgilaydi; `page` uchun standart qiymat `/a/`, `s3` uchun esa sayt bilan boshqa domenga mansub manzil ko‘rsatilishi shart.
- `cdn_out` mahalliy resurslar katalogini belgilaydi, faqat mahalliy chiqishda ishlatiladi. `suffix` resurs qoʻshimchasini belgilaydi. Markdown doimiy `.md` qoʻshimchasini saqlab qoladi.
- `extensionless` resurslar kengaytmasini tashlab yuborish yoki qoldirishni boshqaradi.
- `importmap` tashqi bog‘liqliklar xaritasini belgilaydi. Nomlar ham, manzillar ham yoki `/` bilan tugashi, yoki hech biri `/` bilan tugamasligi kerak. `app` rejimida barcha bog‘liqliklar oldindan yig‘ilishi shart; import xaritasi saqlanib qolishi mumkin emas.
- `publish.js` da `s3.publish(assets, pages)` ni sozlang. Konstruktor to'liq ro'yxatni xotirada to'plab, e'lon qilish callbacki tugashini kutadi. Ikkala obyekt to'plami ham yo'lni kalit, `[Buffer, MIME turi]` ni qiymat sifatida ishlatadi. Callback sozlanmagan bo'lsa, faqat konstruksiyalash bajariladi.
- S3 tildan kelib chiqib HTML ni yaratadi va siqadi. Ko'p tilli havolalar sayt xaritasiga yoziladi.
- Birinchi ekran grafikasi [wait.svg](../../src/svg/wait.svg) da saqlanadi. Qurish vaqtida faqat bitta SVG ichiga joylanadi, `.W:before` va `.W:after` bir xil `data:` manzildan foydalanadi, shuning uchun rasmni qo'shimcha so'rov orqali yuklash shart emas. Ikki qavatli halqa turli tezlikda aylanib, ichki chegaraga oqim hissini beradi. Grafikani o'zgartirish undan foydalanadigan barcha HTML elementlarini o'zgartiradi.
- Doimiy kirish nuqtasi `/B.js` avval import xaritasini ro'yxatdan o'tkazadi, keyin uslublar va modul skriptlarini parallel yuklaydi. Barcha so'rovlar tugagach, `body` dan `W` sinfi olib tashlanadi. Tizim dinamik effektlarni kamaytirish uchun grafikani harakatsiz qiladi, skriptlar o'chirilganda esa to'g'ridan-to'g'ri statik matnni ko'rsatadi.
- Nashr qilishda obyektlar turi boʻyicha `Content-Type` sozlanadi. Avval hashlangan resurslar yuklanadi. Birinchi ulanishda avval `B.js` yoziladi, soʻngra oddiy sahifalar va bosh sahifa yoziladi. Keyingi nashrlarda bosh sahifadan soʻng `B.js` almashtiriladi. `/B.js` uchun `Cache-Control: no-store` belgilanadi va CDN ham xizmat ishchi potoklari keshni chetlab oʻtadi.
- `webc site s3 --preview` sahifalar va statik resurslarni to'g'ridan-to'g'ri xotiradan taqdim etadi, e'lon qilish callbackini o'tkazib yuboradi. Ildiz yo'li bundan mustasno, oxirida qiyofli belgi bo'lgan manzillar 301 kod bilan qiyofli belgisi bo'lmagan manzilga yo'naltiriladi, qidiruv parametrlari saqlanib qoladi.

### Navigatsiya va yo‘llar

Sayt ichidagi o‘tishlar yo‘nalishga qarab kerakli yon panelni aniqlaydi, asosiy matn va yon panel bir vaqtda o‘qiladi. Bir xil manzildagi yon panel va qidiruv so‘rovlarini birgalikda ishlatadi; so‘rov faqat oxirgi o‘quvchi chiqib ketgandan keyin to‘xtatiladi. Oflayn ilovaga kirishilganda esa joylashtirilgan ma’lumotlar bevosita o‘qiladi.

`nav` va `route` ikkalasi ham chiqish yo‘li `out` ni kalit sifatida ishlatadi; `nav` dagi bandlar yozilish tartibiga ko‘ra yuqori panelda chiqadi, faollashtirilgan band `out` ning statik prefiksi asosida mos keladi (masalan, `doc/{path}` `doc` va `doc/*` bilan mos keladi). O‘rinbosarli `nav` bandlari uchun `href` aniq ko‘rsatilishi shart (masalan, `href: doc`).

Qo‘llab-quvvatlanadigan maydonlar ro‘yxati quyidagicha:

- `i18n`: faqat `nav` da ishlatiladi, tarjima kalitiga mos keladi; standart qiymat — `out`.
- `href`: faqat `nav` da ishlatiladi, navigatsiya havolasining chiqish yo‘li; standart qiymat — `out`.
- `src`: manba fayl shabloni, `{lang}`, `{name}` va `{path}` ni qo‘llab-quvvatlaydi. Ko‘rsatilmaganda faqat chiqishga ega virtual sahifa deb hisoblanadi.
- `view`: renderlanadigan ko‘rinish nomi, standart qiymat — `doc`.
- `ignore`: e’tiborga olinmaydigan fayl nomlari yoki nisbiy yo‘llar ro‘yxati.
- `rss`: `true` qilib belgilanganda standart RSS qo‘shiladi; kanal nomini ham ko‘rsatish mumkin.
- `back`: qaytish manzili; `out`, tarjima kaliti `i18n` va `mode` (`all` yoki `mob`) ni o‘z ichiga oladi.
- `href_base`, `dir_base`, `img_base`: hujjat havolalari, mazmun ro‘yxati va rasmlar asosiy manzillarini ustidan yozadi.
- `ext_blank`: tashqi havolalarning yangi oynada ochilishini ustidan yozadi.

Hujjat marshrutlari uchun yagona tarzda `doc/{path}` va `href: doc` ishlatiladi:

- `README.md` katalog marshrutiga birlashtiriladi (ildiz katalogdagi `README.md` `doc` sifatida chiqariladi, `<dir>/README.md` esa `doc/<dir>` sifatida chiqariladi).
- Sayt `{lang}` ni o‘z ichiga olgan `doc/*` marshrutini belgilagan bo‘lsa, `<doc_root>/index.nt` da bo‘sh bo‘lmagan yon panel tartibi majburiy ravishda e’lon qilinishi kerak (tekis ro‘yxat yoki ichma-ich xaritalar qo‘llab-quvvatlanadi, bandlar uchun `.md` qo‘shimchasini tashlab ketish mumkin). U yo‘q yoki bo‘sh bo‘lsa, qurish jarayoni darhol to‘xtatiladi.
- `index.nt` da `README` tashlab ketilgan taqdirda ham, hujjatning bosh sahifasi `doc` doimo eng oldinda turadi; ro‘yxatga kiritilmagan sahifalar esa yo‘l bo‘yicha alifbo tartibida oxiriga qo‘shiladi.
- Kichik katalogdagi `name.md` faylidan frontmatter olib tashlangandan keyin faqat bitta birinchi darajali sarlavha (`# Sarlavha`) qolsa, u ushbu katalogning guruh belgisi sifatida ishlatiladi va alohida sahifa yaratilmaydi; tarjima mavjud bo‘lmasa, manba tilidagi sarlavhaga qaytiladi. Matn o‘z ichiga olgan `name.md` esa odatdagidek oddiy sahifa sifatida ishlov beriladi.

Sahifalar chiqish yoʻli boʻyicha barqaror saralanadi; bir xil chiqish uchun faqat birinchi mos manba qoldiriladi.

- E'lon qilish paytida manba matnining boshidagi `publish: false` tegi mos yo'l, komponent, lug'at va ko'p tilli indekslarni chiqarib tashlaydi. Ochiq komponent yoki uning namoyishi bevosita yoki bilvosita qoralamaga havola qilsa, qurish bog'liqliklar zanjirini ro'yxatlab, jarayonni to'xtatadi.
- E'lon qilingan sahifaning tarjimasi mavjud bo'lmasa, bo'sh bo'lsa yoki alohida qoralama sifatida belgilangan bo'lsa, qurish xatolarni umumlashtirib xato holati chiqaradi va avvalgi e'lon katalogini saqlab qoladi. Lug'atda so'z yetishmasligi ham e'lon qilishga to'sqinlik qiladi.
- Ishlab chiqish rejimi (`webc dev`): `publish: false` deb belgilangan sahifalar va komponentlar baribir qisqacha tavsif, asosiy matn va demoni koʻrsatadi hamda karta va sarlavhada «Nashr qilinmagan» yorligʻini belgilaydi, biroq `llms.txt`, `sitemap.xml` va RSS ga kirmaydi. Yetishmayotgan tarjimalar mavjud tillarni koʻrishga xalaqit bermaydi; tarjima qilinmagan hujjat yoki blog tili yoʻliga murojaat qilinganda 404 qaytariladi.

## Koʻp tillik indeks

`site.nt` faylida `url` sohasini rasmiy saytning to‘liq manziliga, masalan, `https://webc.site` ga qo‘ying. `page` va `s3` rejimlari asosiy saytda til indeksini va sayt xaritasini joylaydi. Ishlab chiqish serveri `page` rejim yo‘llaridan foydalanadi. Oflayn ilova faqat `index.html` va `app.js` fayllarini chiqaradi.

- `/llms.txt` indeks kirish nuqtalarini til boʻyicha roʻyxatga oladi, standart kirish tili birinchi joyda turadi.
- `/zh/llms.txt` hujjatlar, bloglar va komponentlar guruhlariga boʻlib, sarlavha, qisqa tavsif va Markdown manzilni roʻyxatga oladi. Boshqa tillar uchun `zh` mos til kodiga almashtiriladi.
- `/sitemap.xml` qidiruv tizimlariga yuboriladigan umumiy indeksdir. Har bir til `/zh/sitemap.xml.gz` kabi fayldan boshlanadi, 50,000 ta manzil yoki dekompressiya qilingandan keyin 50 MiB dan oshganda `sitemap-2.xml.gz` kabi boʻlimlar yaratilishini davom ettiradi. Joylashtirishda gzip fayllarini oʻz holida taqdim etish kerak, qayta siqishdan saqlanadi.
- Har bir sayt xaritasi yozuvi faqat standartlashtirilgan veb-sahifa manzilini o‘z ichiga oladi; unda mavjud tarjimalar hamda `lang.default`ga yo‘naltiruvchi `x-default` ko‘rsatiladi. Asl matn tarixi mavjud bo‘lsa, `lastmod` yoziladi. Tarjimalar mustaqil tahrirlanmaganligi sababli bu maydon ko‘rsatilmaydi.

### Markdown asosiy matni

Asosiy matn faqat manba fayli mavjud bo‘lgan sahifalardan eksport qilinadi. Qurish jarayonida bosh qismdagi metama’lumotlar olib tashlanadi, repozitoriy fayllari va rasmlar esa `md` ning asosiy manzilidan qayta foydalanadi.

- `page` to‘g‘ridan-to‘g‘ri `/zh/index.md`, `/zh/doc/dev.md` va shu kabi fayllarni taqdim etadi. Asosiy matnlarni ushbu yo‘llar orqali o‘zaro havolalash mumkin.
- S3 rejimi asosiy matnni resurslar to'plamida saqlaydi, kalit nomi `<hash>.md`, turi `text/markdown; charset=utf-8`. Konstruktor avval asosiy matn manzilini aniqlaydi, keyin ushbu manzilga havola qiladigan sahifalar va indeksni yaratadi.
- `s3` rejimida asosiy matndagi hujjatlar o‘zaro havolalari tegishli tilning veb-sahifasiga yo‘naltiriladi, shu bois ikkita hujjatning fayl nomlari bir-biriga bog‘lanib qolmaydi. Veb-sahifa joriy versiyaning Markdown manzilini taqdim etadi.

Dastlabki ekran va keyingi navigatsiyalar koʻrish raqami asosida modul yuklash vazifasini baham koʻrishadi. Maqola oʻzgartirilganda yuklangan koʻrish kodi qayta ishlatiladi, sahifa kontenti va montaj holati esa hali ham joriy sahifa tomonidan boshqariladi. Yuklash muvaffaqiyatsiz tugagganda, keyingi navigatsiyada modul qayta soʻraladi.

Veb-sahifalar `rel="describedby"` orqali til indeksiga, `rel="alternate" type="text/markdown"` orqali asosiy matnga qaratiladi. Sahifa yoki til almashtirilganda kanonik manzil, tillararo havolalar, boʻlish uchun tavsif va strukturali maʼlumotlar sinxron yangilanadi. 404 sahifasi `noindex` sifatida belgilanadi.

Format [llms.txt taklifi](https://llmstxt.org/), [sayt xaritasi protokoli](https://www.sitemaps.org/protocol.html) va [Google koʻp tillik veb-sahifalar yoʻriqnomasi](https://developers.google.com/search/docs/specialty/international/localized-versions) asosida.

## Ochiq fayllar

Loyiha ildiz katalogidagi `public/` sayt ildiz yoʻliga mos keladi. Ishlab chiqishda fayllarni Rsbuild taqdim etadi, `page` ularni chiqish katalogiga nusxalaydi, S3 rejimi esa ularni asosiy sayt obyektlar toʻplamiga oʻqiydi. Oflayn ilova ushbu fayllarni oʻz ichiga olmaydi.

- Sayt belgisi sayt katalogidagi `logo.svg` faylidan oʻqiladi. Mahalliy qurilish manba faylni `public/favicon.svg` sifatida nusxalaydi. S3 rejimi xotirada shu nomli obyekt yaratadi. Ikkala rejim ham `favicon.ico`, PNG fayli va ilova manifestini yaratadi. Brauzer tabl ikonkasini `/favicon.ico` manziliidan oʻqiydi.
- Ishlab chiqish serveri yo‘nalishlarni skanerlaganda faqat manba matnni o‘qiydi; sahifa, katalog yoki indeksga kirilgandagina tegishli tildagi tarjimani o‘qiydi. Tarjima va yetishmayotgan tarjimalar natijalari keyingi skanerlashgacha keshda saqlanadi. E’lon qilishdan oldin barcha sahifalarning tarjimasi baribir tekshiriladi.
- Rivojlantirish serveri sayt, komponentlar va kengaytmalar kataloglaridagi qisqa vaqt ichidagi saqlashlarni bir tekshiruvga birlashtiradi. Tekshiruv ketma-ket bajariladi, muvaffaqiyatli yakunlanganda yoʻnalish almashtiriladi. Sozlamada xato boʻlsa, mavjud sahifa saqlanib qoladi; tuzatib qayta saqlash orqali qayta urinish mumkin.
- Ishlab chiqish serveri ikonka manba fayllarini kuzatib turadi. Saqlangach, ikonkalar avtomatik qayta yaratilib, sahifaga yangilanish bildiriladi. Agar SVG vaqtincha tahlil qilinmasa, avvalgi ikonka saqlanib qoladi; tuzatilgach yangilash davom ettiriladi.
- Ilova manifesti 192 va 512 piksellik o‘lchamlar uchun shaffof hamda kesish mumkin bo‘lgan ikonkalarni taqdim etadi. Kesish mumkin bo‘lgan ikonkalar va Apple tegish ekran ikonkalari `favicon.bg` ni fon rangi sifatida ishlatadi. `favicon.pad` 64 birlikli kanvastagi bir tomon bo‘shlig‘ini bildiradi; standart qiymat — 12. Kesish mumkin bo‘lgan ikonkada kamida 14 bo‘shliq qoldirilishi kerak, shunda to‘rtburchak naqshning to‘rt burchagi ham [doiraviy xavfsizlik zonasida](https://www.w3.org/TR/appmanifest/#icon-masks) qoladi.
- Ikonka manba fayllari, sayt konfiguratsiyasi va qo‘lda saqlanadigan ochiq fayllarni topshiring. `public/` ichida avtomatik yaratilgan ikonkalar va ilova manifestini topshirish shart emas; ularning nomlari loyiha ildiz katalogidagi `.gitignore` da keltirilgan.
- Birinchi ishga tushirishda yetishmayotgan `robots.txt` yaratiladi, keyingi qo‘l kiritilgan o‘zgarishlar esa saqlanib qoladi. Domen o‘zgartirilganda undagi sayt xaritasi manzili ham sinxron yangilanishi kerak.
- Domen tasdiqlash fayllarini `public/` ga joylashtirish mumkin. Sayt xaritasi va RSS yo‘llar asosida avtomatik yaratiladi, qo‘lda saqlab turish shart emas.

## Yordamchi eksportlar

Yo‘l bo‘yicha import qilganda quyidagi qurilish yordamchi interfeyslari ham taqdim etiladi:

- `@webc.site/site/conf.js` modulining `confLoad(options)`: parametrlar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` dan iborat, normalizatsiya qilingan sayt sozlamalari qaytaradi.
- `@webc.site/site/dev.js` modulining default eksporti rivojlanish serverini ishga tushiruvchi funksiya boʻlib, parametrlar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host` dan iborat.
- `@webc.site/site/route.js` faylidagi `routeScan(conf)`: `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` ni qaytaradi. Manba fayli mavjud sahifalarning asosiy matni `page.source.text(lang)` orqali o‘qiladi. Avval `text.get(lang)` chaqirilgan joylarda endi ushbu funksiya chaqiriladi; tarjima mavjudligini tekshirishda esa `undefined` bilan taqqoslanadi.
- [Komanda qatori vositasi](https://www.npmjs.com/package/@webc.site/cli) tarjima va komponentlarni nashr etish qaytish funksiyalari bilan oldindan sozlangan.
