# @webc.site/rsbuild

Vieningas [Rsbuild](https://rsbuild.dev/) papildinių rinkinys ir kūrimo serverio tarpinė programinė įranga, skirta Web ir [Lynx](https://lynxjs.org/) dviejų platformų kūrimui.

Atsakingas už Stylus kompiliavimo ir tarpkomponentinių stilių apribojimų tikrinimo prijungimą, `$i18n` makrokomandų perrašymą realiuoju laiku, kūrimo metu teikiamą kalbų paketų užklausų sąsają ir failų pakeitimų karštąjį perkrovimą, taip pat komponentų demonstracinės svetainės išteklių indekso sąsają.

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Sugeneruoti Web Rsbuild konfigūraciją su demonstracinės svetainės kūrimo tarpine programine įranga
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Sugeneruoti Lynx Rsbuild konfigūraciją su SSE perkrovimo kanalu
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Patikrinti komponentų stilių taisykles (draudžiama @import tarp komponentų _.styl failuose)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Sąsaja

### rsbuildConf

`await rsbuildConf(opts)` sugeneruoja visą Rsbuild konfigūracijos objektą:

- Bendrosios parinktys: `cwd`, `target` (`'web'` arba `'lynx'`), `entry`, `out_dir` (pagal nutylėjimą `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web būdingos parinktys: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Pasirinkus `target: 'lynx'`, įkeliamas [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), o `@webc.site/web`, `clip.js` ir `scroll.js` automatiškai peradresuojami į atitinkamas [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) realizacijas ir sukonfigūruojama `all-in-one` paketų skaidymo strategija

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ir nuolatinio įvykių srauto kelias `I18N_WATCH_PATH` (`'/_i18n_watch'`) eksportuojami iš numatytojo įėjimo:

- Prieš konvertuojant `.styl`, vykdomas `stylCheck`
- Konvertuojant `.js` modulį su `$i18n`, aukštyn surandamas komponento `i18n/<from_lang>/_.nt` failas ir iškviečiamas `i18nTransform`
- Kūrimo serveryje integruota `/_i18n/<comp_key>/<lang>.js` kompiliavimo pagal poreikį sąsaja ir `.nt` failų stebėjimo SSE siuntimas

### stylCheck ir stylCompile

Importuojama iš `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: tikrina, ar visuose failuose, pasibaigiančiuose `/_.styl`, nėra `@import` taisyklių; aptikus tarpkomponentinę nuorodą, išmetama struktūrizuota klaida ir nurodoma importuoti `_.js` faile
- `stylCompile(code, file_path, compress = false)`: pirmiausia vykdomas `stylCheck`, tada naudojant [Stylus](https://stylus-lang.com/) kompiliuojama į gryno CSS eilutę

### pluginLynxReload ir lanIpFind

Importuojama iš `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registruoja `RELOAD_PATH` (`'/_webc_reload'`) SSE galinį tašką; po kiekvieno sėkmingo Lynx inkrementinio kompiliavimo į hosto klientą siunčiama `data: reload`
- `lanIpFind()`: grąžina pirmąjį šio kompiuterio ne loopback IPv4 LAN adresą, skirtą mobiliesiems įrenginiams nuskaityti arba įvesti derinimo adresą

### Demonstracinės svetainės įrankiai ir papildiniai

Importuojama iš `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: demonstracinės svetainės kūrimo režimu perima `/ls/<lang>.json` ir `/doc/<Comp>/<lang>.md` ir dinamiškai grąžina komponentų sąrašą bei dokumentaciją
- Pagalbiniai eksportai: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
