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

`rsbuildConf(opts)` to'liq Rsbuild konfiguratsiya obyektini yaratadi:

- Umumiy parametrlar: `cwd`, `entry`, `out_dir` (standart `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Chiqish va sahifa parametrlari: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, voqealar oqimi yo‘li `I18N_WATCH_PATH` (`'/_i18n_watch'`) hamda yordamchi funksiyalar `compDirFind`, `devLangLoad` standart kirish nuqtasidan eksport qilinadi:

- `.styl` fayllarini konvertatsiya qilishdan oldin `stylCheck` bajariladi
- `$i18n` o‘z ichiga olgan `.js` modullarini o‘zgartirishda eng yaqin `i18n/<from_lang>/_.nt` faylga yuqoriga joylashuvini aniqlaydi (`demo/` katalogi chegarasida avtomatik to‘xtaydi, demo fayllari komponentning asosiy atamalaridan noto‘g‘ri foydalanishining oldini oladi)
- Ishlab chiqarish rejimida asosiy paket atamalari `manifest` orqali `i18nReg` ga, demo paketlari `demo_manifest` orqali `i18nComp` ga kompilyatsiya qilinadi; ishlab chiqish serverida `/_i18n/<comp_key>/<lang>.js` talab bo‘yicha kompilyatsiya interfeysi va `.nt` fayllarini kuzatuvchi SSE uzatmalari mavjud

### boot va runtimeMapBuild

`@webc.site/rsbuild/boot.js` dan import qilinadi:

- `runtimeMapBuild()`：`@webc.site/i18n` va ichki CSS injektorining haqiqiy yo‘lini tahlil qiladi, shu bilan birga Rsbuild `alias` hamda `dl` qurilishi uchun `dl_map` ni qaytaradi
- `i18nBootCode(opts)`: umumiy `langConf` va `/_i18n_watch` ishlab chiqish kuzatuv boshlang‘ich kodini generatsiya qiladi

### stylCheck va stylCompile

`@webc.site/rsbuild/stylCheck.js` dan import qilingan:

- `stylCheck(code, file_path)`: `/_.styl` bilan tugaydigan barcha fayllarda `@import` qoidalari mavjudligini tekshiradi; komponentlararo havola topilsa, tuzilgan xato tashlaydi va uni `_.js` ichida import qilishni tavsiya etadi
- `stylCompile(code, file_path, compress = false)`: avval `stylCheck` ni bajaradi, so‘ng [Stylus](https://stylus-lang.com/) yordamida sof CSS satriga kompilyatsiya qiladi
