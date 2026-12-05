# @webc.site/rsbuild

Egységesíti a Web és a [Lynx](https://lynxjs.org/) kettős platform buildjeihez szükséges [Rsbuild](https://rsbuild.dev/) bővítménykészletet és a fejlesztői szerver middleware-t.

Szerepe: a Stylus-fordítás és a komponensek közti stíluskorlát-ellenőrzés csatolása, a `$i18n` makró valós idejű átírása, a fejlesztési nyelvcsomag-kérési interfész és a fájlmódosítás-élőfrissítés biztosítása, valamint a komponens bemutatóoldal erőforrás-index interfész.

## Használat

A minta a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) fájlból származik:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Bemutatóoldal-fejlesztői middleware-vel ellátott Web Rsbuild konfiguráció generálása
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE újratöltési csatornával ellátott Lynx Rsbuild konfiguráció generálása
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Komponens-stíluszabályok ellenőrzése (a _.styl-ben komponensek közti @import tilos)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfész

### rsbuildConf

Az `await rsbuildConf(opts)` teljes Rsbuild konfigurációs objektumot generál:

- Általános opciók: `cwd`, `target` (`'web'` vagy `'lynx'`), `entry`, `out_dir` (alapértelmezetten `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specifikus opciók: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` kiválasztásakor betölti a [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)-t, és automatikusan átirányítja a `@webc.site/web`, `clip.js` és `scroll.js` elemeket a [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) megfelelő implementációira, valamint `all-in-one` csomagfelosztási stratégiát állít be

### pluginWebc

A `pluginWebc({ cwd, from_lang, is_prod, manifest })` és a folyamatos eseményáram-útvonal `I18N_WATCH_PATH` (`'/_i18n_watch'`) az alapértelmezett belépési pontból exportálva:

- `.styl` konverzió előtt `stylCheck` futtatása
- A `$i18n`-t tartalmazó `.js` modul konverziókor felfelé keresi a komponens `i18n/<from_lang>/_.nt` fájlját, és meghívja az `i18nTransform`-t
- A fejlesztői szerverbe beépített `/_i18n/<comp_key>/<lang>.js` kérés-alkot fordítási interfész és `.nt` fájlfigyeléshez kapcsolódó SSE push

### stylCheck és stylCompile

Importálás a `@webc.site/rsbuild/stylCheck.js`-ből:

- `stylCheck(code, file_path)`: Ellenőrzi, hogy a `/_.styl` végződésű fájlokban van-e `@import` szabály; komponensek közti hivatkozás esetén strukturált hibát dob, és a `_.js`-ben történő importálásra utal
- `stylCompile(code, file_path, compress = false)`: Először `stylCheck`-t futtat, majd [Stylus](https://stylus-lang.com/) segítségével tiszta CSS stringgé fordít

### pluginLynxReload és lanIpFind

Importálás a `@webc.site/rsbuild/lynxReload.js`-ből:

- `pluginLynxReload()`: Regisztrálja a `RELOAD_PATH` (`'/_webc_reload'`) SSE végpontot, és minden hibamentes Lynx inkrementális fordítás után `data: reload` üzenetet küld a hosting kliensnek
- `lanIpFind()`: Visszaadja a gépen az első nem hurokos IPv4 helyi hálózati címet, mobil eszközök QR-kód-olvasásához vagy hibakereső cím megadásához

### Bemutatóoldal-eszközök és bővítmények

Importálás a `@webc.site/rsbuild/site.js`-ből:

- `pluginSite({ cwd, ui_dir, from_lang })`: A bemutatóoldal fejlesztési módban elcsaptolja a `/ls/<lang>.json` és a `/doc/<Comp>/<lang>.md` kéréseket, és dinamikusan visszaadja a komponenslistát és a dokumentációt
- Segéd exportok: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
