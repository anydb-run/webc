# @webc.site/rsbuild

WebC uchun [Rsbuild](https://rsbuild.dev/) kompilyatsiya plagini, uslub tekshiruvi va umumiy boshlang‘ich kod generatori.

Stylus kompilyatsiyasini va komponentlararo uslub cheklovlarini tekshirishni ulash, komponent/demo chegaralari bo‘yicha `$i18n` makrolarini qayta yozish, ishlab chiqish davrida talab bo‘yicha til paketlari va SSE issiq yangilash interfeysini taqdim etish hamda ish vaqti yo‘l xaritalari va boshlang‘ich kodni generatsiya qilish.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) dan:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus va $i18n kompilyatsiya plaginlari bilan konfiguratsiya yaratish
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Komponent uslub qoidalari tekshiruvi (_.styl ichida komponentlararo @import taqiqlanadi)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfeyslar

### rsbuildConf

`rsbuildConf(opts = {})` to'liq Rsbuild konfiguratsiya obyektini yaratadi:

- `cwd`: loyiha ildiz katalogi, standart holatda `process.cwd()`.
- `entry`: Rsbuild kirish nuqtasi obyekt, masalan `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: chiqish katalogi, `cwd` ga nisbatan, standart holatda `'dist'`.
- `html_template`: sahifa shabloni yo'li, faqat HTML plagini o'chirilmagan taqdirda ishlaydi.
- `asset_prefix`: resurslar manzili prefiksi, ko'rsatilmaganda Rsbuild standart qiymati ishlatiladi.
- `clean_dist`: qurish oldidan chiqish katalogini tozalash kerakmi, standart holatda ishlab chiqarish rejimida yoqiladi.
- `flat_hash`: `true` ga qo'yilganda resurslar chiqish ildiz katalogiga tekis joylashtiriladi, 12 belgili kontent xeshi va `flat_ext_li` ko'rsatgan kengaytma ishlatiladi. Demo oldindan ko'rish va sayt qurishda ushbu rejimdan foydalaniladi.
- `single_bundle`: `true` ga qo'yilganda asinxron kod bloklari va ichki uslublar o'chiriladi, rasm kabi resurslar Data URL ga aylantiriladi va bitta oflayn paket yaratiladi.
- `imports`: tashqi bog'liqliklar tasviri, kalitlar modul nomi yoki oxirida `/` bo'lgan prefiks bo'ladi, mos keluvchi importlar asl ESM tashqi import sifatida saqlanadi.
- `flat_ext_li`: `flat_hash` rejimidagi `[js, css, font, svg, png]` kengaytmalar ro'yxati, standart holatda `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: manba tili, standart holatda `zh`.
- `is_prod`: ishlab chiqarish rejimi yoqilganmi, standart holatda `false`. Yoqilganda `mode: 'production'` sozlanadi va plaginlarga uzatiladi.
- `manifest` va `demo_manifest`: ishlab chiqarish rejimidagi til paketlari ro'yxati, `i18nReg` va `i18nDemo` ni yaratish uchun ishlatiladi.
- `define`: kompilyatsiya paytidagi doimiy qiymatlar almashtirish jadvali.
- `disable_html`: `true` ga qo'yilganda HTML plagini o'chiriladi.
- `emit_manifest`: `true` ga qo'yilganda Rsbuild manifest fayli yaratiladi.
- `onI18n`: lug'at yangilanishi qaytish funksiyasi `onI18n(comp_key)`, ko'rsatilmaganda SSE orqali eshittirish yuboriladi.
- `extra_plugins`: WebC plaginlaridan keyin qo'shiladigan Rsbuild plaginlari ro'yxati.
- `extra_alias`: ish vaqti aliaslaridan keyin qo'shiladigan, ichki tasvirni ustidan yozish mumkin bo'lgan yo'l aliaslari.

Konfiguratsiya doimiy `web` muhitidan foydalanadi, kuzatishda `.git`, `node_modules` va istalgan darajadagi `i18n` kataloglari e'tiborga olinmaydi.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` standart kirish nuqtasidan eksport qilinadi, barcha maydonlar ko'rsatilmaydi, `cwd` standart holatda `process.cwd()`, `from_lang` standart holatda `zh`, `is_prod` standart holatda `false`, ro'yxatlar standart holatda bo'sh obyekt.

Rivojlanish so'rovi prefiksi `DEV_I18N_PREFIX` va voqealar oqimi yo'li `I18N_WATCH_PATH` `@webc.site/rsbuild/const.js` dan eksport qilinadi, mos ravishda `/_i18n/` va `/_i18n_watch`. Plagin xatti-harakatlari quyidagilarni o'z ichiga oladi:

- `.styl` fayllarni o'zgartirishdan oldin `stylCheck` bajariladi, so'ng `@1-/stylus` orqali kompilyatsiya qilinadi.
- `.pug` shablonlari brauzer tomonidagi DOM yangilanish modullariga kompilyatsiya qilinadi.
- `@webc.site/compile` ning `i18nFile` vositasi orqali `$i18n` makrosini import qiladigan modullar o'zgartiriladi, yuqoriga eng yaqin `i18n/<from_lang>/_.nt` fayli aniqlanadi va `demo/` katalog chegarasida avtomatik to'xtatiladi, demo fayllarning komponentning asl atamalaridan noto'g'ri foydalanishini oldini oladi.
- Ishlab chiqarish rejimida asosiy paket atamalari `manifest` orqali `i18nReg` ga kompilyatsiya qilinadi, demo paketi `demo_manifest` orqali `i18nDemo` ga kompilyatsiya qilinadi.
- Rivojlanish serveri `/_i18n/<comp_key>/<lang>.js` zarur bo'lganda kompilyatsiya interfeysi va `/_i18n_watch` SSE uzatmasini taqdim etadi. `.nt` fayllari o'zgarganda `onI18n(comp_key)` chaqiriladi, ko'rsatilmaganda SSE mijozlariga eshittirish yuboriladi.

### boot va runtimeMapBuild

`@webc.site/rsbuild/boot.js` dan import qilinadi:

- `runtimeMapBuild()`: `@webc.site/rsbuild/css.js` va `@webc.site/pugc/rt.js` ning haqiqiy yo'llarini tahlil qilib `{ alias, dl_map }` qaytaradi. `alias` Rsbuild ga ish vaqti importlarni tahlil qilish uchun, `dl_map` modul nomlarini `[yuklab olinadigan fayl nomi, mutlaq yo'l]` ga tasvirlash uchun ishlatiladi.
- `i18nBootCode(opts)`: til yo'lantirish kodini qaytaradi. `opts` quyidagi maydonlarni qo'llab-quvvatlaydi:
  - `ui_root`: komponentlar katalogi, `ui/$i18n/_.js` ni topish uchun ishlatiladi.
  - `lang_li`: mavjud tillar ro'yxati.
  - `from_lang`: manba tili, standarta bo'sh satr.
  - `lang_expr`: boshlang'ich til sifatida uzatiladigan ifoda satri; keltirilmaganda runtime tomonidan aniqlanadi.
  - `lang_hash_li`: butun sayt til paketlari sheh ro'yxati; uzatilganda `setPacks(lang_base, lang_hash_li)` hosil qiladi.
  - `lang_base`: til paketlari old qismi, standarta `'/'`.
  - `dev_watch`: `true` qilinganda `$i18n/dev.js` dan `devWatch` import qilinadi va issiq yangilanish voqea oqimiga ulanadi.

### stylCheck va stylCompile

`@webc.site/rsbuild/stylCheck.js` dan import qilingan:

- `stylCheck(code, file_path)`: `/_.styl` da tugaydigan barcha fayllarda `@import` qoidasi borligini tekshiradi; komponentlararo havola aniqlanganda `[10, message]` struktur xatoni tashlaydi va `_.js` da import qilishni maslahat beradi.
- `stylCompile(code, file_path)`: avval `stylCheck` ni bajiradi, so'ng `@1-/stylus` orqali asl ichki qatlamni saqlaydigan CSS sriga kompilyatsiya qiladi. Ishlab chiqish ko'rib chiqish, sayt qurish va komponentlarni taqsimot bu kirish nuqtasidan umumiy foydalanadi.

### Uslub kirita va voqea oqimi

- `css(txt, root = globalThis.document)`: `@webc.site/rsbuild/css.js` dan import qilinadi. Uslub matnini belgilangan hujjat yoki Shadow Root'ga kiritadi, konteyner bo'yicha takrorlanishlarni olib tashlaydi va kiritilgan `CSSStyleSheet` yoki `<style>` elementini qaytaradi; takrorlangan yoki nojo'ya holatda `null` qaytaradi.
- `cssLoad(url, doc = globalThis.document)`: Hujjatga `url` manziliga ishora qiluvchi uslublar jadvali havolasini kiritadi, manzil bo'yicha takrorlanishlarni olib tashlaydi va `<link>` elementini yoki `null` ni qaytaradi.
- `sseHub()`: `@webc.site/rsbuild/sse.js` dan import qilinadi va `{ serve, broadcast, close }` ni qaytaradi. `serve(req, res)` SSE javobini boshqarishni o'z zimmasiga oladi, `broadcast(data = 'reload')` xabarni tarqatadi, `close()` esa barcha mijozlarni yopadi va tozalaydi.
