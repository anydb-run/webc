# @webc.site/rsbuild

Enoten nabor vtičnikov in vmesna programska oprema razvojnega strežnika za [Rsbuild](https://rsbuild.dev/), ki omogoča gradnjo tako za splet kot za [Lynx](https://lynxjs.org/).

Odgovorna za priklop prevajanja Stylus in preverjanja omejitev slogov med komponentami, preoblikovanje makrov `$i18n` v realnem času, zagotavljanje vmesnika za zahteve jezikovnih paketov med razvojem in vroče osveževanje ob spremembah datotek ter vmesnika za indeks virov mesta za prikaz komponent.

## Uporaba

Predstavitev je na voljo v [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ustvari konfiguracijo Rsbuild za splet z vmesno programsko opremo za razvoj mesta za prikaz
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Ustvari konfiguracijo Rsbuild za Lynx s kanalom za ponovno nalaganje SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Preveri pravila slogov komponent (prepoveduje @import med komponentami v datotekah _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Vmesniki

### rsbuildConf

`await rsbuildConf(opts)` ustvari celoten objekt konfiguracije Rsbuild:

- Splošne možnosti: `cwd`, `target` (`'web'` ali `'lynx'`), `entry`, `out_dir` (privzeto `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti, posebne za splet: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Če je izbrana možnost `target: 'lynx'`, se naloži [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), ki samodejno preusmeri `@webc.site/web`, `clip.js` in `scroll.js` na ustrezne izvedbe v [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ter nastavi strategijo razdelitve paketov `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` in trajna pot pretoka dogodkov `I18N_WATCH_PATH` (`'/_i18n_watch'`) se izvažata iz privzetega vhoda:

- Pred prevajanjem datotek `.styl` se izvede `stylCheck`
- Ob prevajanju modulov `.js` z `$i18n` se navzgor poišče datoteka komponente `i18n/<from_lang>/_.nt` in pokliče `i18nTransform`
- Razvojni strežnik vključuje vmesnik `/_i18n/<comp_key>/<lang>.js` za prevajanje po potrebi ter poslušanje datotek `.nt` za oddajanje SSE

### stylCheck in stylCompile

Uvozi iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)` preveri, ali se v vseh datotekah, katerih ime se konča z `/_.styl`, pojavljajo pravila `@import`; ob odkritju sklicevanja med komponentami sproži strukturirano napako in predlaga uvoz v datoteko `_.js`
- `stylCompile(code, file_path, compress = false)` najprej izvede `stylCheck`, nato pa z [Stylus](https://stylus-lang.com/) prevede vsebino v niz čistega CSS-a

### pluginLynxReload in lanIpFind

Uvozi iz `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()` registrira končno točko SSE `RELOAD_PATH` (`'/_webc_reload'`), ki po vsakem inkrementalnem prevajanju Lynxa brez napak gostujočemu odjemalcu pošlje `data: reload`
- `lanIpFind()` vrne prvi lokalni IPv4 naslov, ki ni povratni, za skeniranje kode z mobilne naprave ali vnos naslova za odpravljanje težav

### Orodja in vtičniki mesta za prikaz

Uvozi iz `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })` v razvojnem načinu mesta za prikaz prestreže poti `/ls/<lang>.json` in `/doc/<Comp>/<lang>.md` ter dinamično vrne seznam komponent in dokumentacijo
- Pomožni izvozi: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
