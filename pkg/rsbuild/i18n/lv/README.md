# @webc.site/rsbuild

[Rsbuild](https://rsbuild.dev/) spraudņu kopa un izstrādes servera starpprogrammatūras, kas apvieno Web un [Lynx](https://lynxjs.org/) divpusējo būvēšanu。

Atbild par Stylus kompilācijas un starpkomponentu stilu ierobežojumu pārbaudes pievienošanu, `$i18n` makro reāllaika pārrakstīšanu, izstrādes fāzes valodu pakotņu pieprasījumu saskarnes un failu izmaiņu karstās atjaunināšanas nodrošināšanu, kā arī komponentu demonstrācijas vietnes resursu indeksa saskarni。

## Lietošana

Demonstrācija no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ģenerē Web Rsbuild konfigurāciju ar demonstrācijas vietnes izstrādes starpprogrammatūru
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Ģenerē Lynx Rsbuild konfigurāciju ar SSE pārslēgšanas kanālu
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Pārbauda komponentu stilu noteikumus (aizliegts @import starp komponentiem failā _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Saskarnes

### rsbuildConf

`await rsbuildConf(opts)` ģenerē pilnīgu Rsbuild konfigurācijas objektu：

- Vispārējās opcijas: `cwd`, `target` (`'web'` vai `'lynx'`), `entry`, `out_dir` (noklusējuma `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web īpašās opcijas: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Ja ir izvēlēts `target: 'lynx'`, tiek ielādēts [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), kas automātiski pāradresē `@webc.site/web`, `clip.js` un `scroll.js` uz atbilstošajām [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) implementācijām un konfigurē `all-in-one` moduļu sadalīšanas stratēģiju

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` un pastāvīgās notikumu straumes ceļš `I18N_WATCH_PATH` (`'/_i18n_watch'`) tiek eksportēti no noklusējuma ieejas punkta：

- Pirms `.styl` konvertēšanas tiek izpildīta `stylCheck`
- Konvertējot `.js` moduļus, kas satur `$i18n`, tiek meklēts komponenta `i18n/<from_lang>/_.nt` un izsaukta `i18nTransform`
- Izstrādes serverī ir iebūvēta saskarne `/_i18n/<comp_key>/<lang>.js` kompilācijai pēc pieprasījuma un `.nt` failu izmaiņu SSE paziņojumu nosūtīšana

### stylCheck un stylCompile

Importējiet no `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: pārbauda, vai visos failos, kuru nosaukums beidzas ar `/_.styl`, nav `@import` noteikumu; konstatējot starpkomponentu saiti, izraisa strukturētu kļūdu ar norādi importēt failā `_.js`
- `stylCompile(code, file_path, compress = false)`: vispirms izpilda `stylCheck`, pēc tam ar [Stylus](https://stylus-lang.com/) kompilē tīru CSS virkni

### pluginLynxReload un lanIpFind

Importējiet no `@webc.site/rsbuild/lynxReload.js`：

- `pluginLynxReload()`: reģistrē SSE galapunktu `RELOAD_PATH` (`'/_webc_reload'`), kas pēc katra Lynx inkrementālās kompilācijas bez kļūdām nosūta saimniekklientam `data: reload`
- `lanIpFind()`: atgriež pirmo lokālā tīkla IPv4 adresi, kas nav cilpas adrese, lai mobilās ierīces varētu noskenēt QR kodu vai ievadīt testēšanas adresi

### Demonstrācijas vietnes rīki un spraudņi

Importējiet no `@webc.site/rsbuild/site.js`：

- `pluginSite({ cwd, ui_dir, from_lang })`: demonstrācijas vietnes izstrādes režīmā pārtver `/ls/<lang>.json` un `/doc/<Comp>/<lang>.md` pieprasījumus, dinamiski atgriežot komponentu sarakstu un dokumentāciju
- Palīgeksportējamie elementi: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
