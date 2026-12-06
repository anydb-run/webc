# @webc.site/rsbuild

Web va [Lynx](https://lynxjs.org/) ikki tomonlama qurilishlari uchun yagona [Rsbuild](https://rsbuild.dev/) plaginlar to‘plami hamda ishlab chiqish serveri middleware’i.

Stylus kompilyatsiyasi va komponentlararo uslub cheklovi tekshiruvini o‘rnatish, `$i18n` makrolarini real vaqt rejimida qayta yozish, ishlab chiqish davrida til paketlari so‘rov interfeysi va fayl o‘zgarishlarini issiq yangilash, hamda komponentlar namoyish sayti resurs indeksi interfeysini ta’minlash.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) dan:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Namoyish sayti ishlab chiqish middleware’i bilan Web Rsbuild konfiguratsiyasini yaratish
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE qayta yuklash kanali bilan Lynx Rsbuild konfiguratsiyasini yaratish
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Komponent uslub qoidalari tekshiruvi (_.styl ichida komponentlararo @import taqiqlanadi)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfeyslar

### rsbuildConf

`await rsbuildConf(opts)` to‘liq Rsbuild konfiguratsiya obyektini yaratadi:

- Umumiy parametrlar: `cwd`, `target` (`'web'` yoki `'lynx'`), `entry`, `out_dir` (standart — `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web’ga xos parametrlar: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` tanlanganda [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) yuklanadi; `@webc.site/web`, `clip.js` va `scroll.js` avtomatik ravishda [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) paketidagi tegishli amalga qayta yo‘naltiriladi hamda `all-in-one` paketlarga ajratish strategiyasi sozlanadi

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` va doimiy voqealar oqimi yo‘li `I18N_WATCH_PATH` (`'/_i18n_watch'`) standart kirish nuqtasidan eksport qilinadi:

- `.styl` fayllarini konvertatsiya qilishdan oldin `stylCheck` bajariladi
- `$i18n` o‘z ichiga olgan `.js` modullarini konvertatsiya qilishda yuqoriga qarab komponentning `i18n/<from_lang>/_.nt` fayli topiladi va `i18nTransform` chaqiriladi
- Ishlab chiqish serveri tarkibida `/_i18n/<comp_key>/<lang>.js` so‘rov bo‘yicha kompilyatsiya interfeysi va `.nt` fayllarini kuzatuvchi SSE push xizmati mavjud

### stylCheck va stylCompile

`@webc.site/rsbuild/stylCheck.js` dan import qilingan:

- `stylCheck(code, file_path)`: `/_.styl` bilan tugaydigan barcha fayllarda `@import` qoidalari mavjudligini tekshiradi; komponentlararo havola topilsa, tuzilgan xato tashlaydi va uni `_.js` ichida import qilishni tavsiya etadi
- `stylCompile(code, file_path, compress = false)`: avval `stylCheck` ni bajaradi, so‘ng [Stylus](https://stylus-lang.com/) yordamida sof CSS satriga kompilyatsiya qiladi

### pluginLynxReload va lanIpFind

`@webc.site/rsbuild/lynxReload.js` dan import qilingan:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE nuqtasini ro‘yxatga oladi; Lynx har safar inkremental va xatosiz kompilyatsiya qilgach, host-klientga `data: reload` yuboradi
- `lanIpFind()`: mahalliy kompyuterdagi birinchi qaytishsiz IPv4 tarmoq manzilini qaytaradi; mobil qurilmalar uchun QR-kodni skanerlash yoki sinov manzilini kiritishda ishlatiladi

### Namoyish sayti vositalari va plaginlari

`@webc.site/rsbuild/site.js` dan import qilingan:

- `pluginSite({ cwd, ui_dir, from_lang })`: namoyish saytining ishlab chiqish rejimida `/ls/<lang>.json` va `/doc/<Comp>/<lang>.md` so‘rovlarini ushlab, komponentlar ro‘yxati hamda hujjatlarini dinamik ravishda qaytaradi
- Yordamchi eksportlar: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
