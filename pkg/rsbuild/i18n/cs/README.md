# @webc.site/rsbuild

Sada pluginů [Rsbuild](https://rsbuild.dev/) a middleware vývojového serveru pro sjednocenou tvorbu pro web i [Lynx](https://lynxjs.org/).

Zajišťuje montáž kompilace Stylus a kontrolu omezení stylů mezi komponentami, reálnou úpravu makra `$i18n`, poskytování rozhraní pro žádosti o jazykové balíčky během vývoje a horkých aktualizací při změnách souborů, jakož i rozhraní pro indexování zdrojů na demonstračním webu komponent.

## Použití

Ukázka pochází ze souboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Vytvoří konfiguraci Web Rsbuild s middlewarem pro vývoj demonstračního webu
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Vytvoří konfiguraci Lynx Rsbuild s kanálem pro přetížení přes SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Ověří pravidla stylů komponent (zakazuje @import mezi komponentami v souborech _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Rozhraní

### rsbuildConf

`await rsbuildConf(opts)` vytvoří kompletní objekt konfigurace Rsbuild:

- Obecné možnosti: `cwd`, `target` (`'web'` nebo `'lynx'`), `entry`, `out_dir` (výchozí `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti specifické pro Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Při zvolení `target: 'lynx'` se načte [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), který automaticky přesměruje `@webc.site/web`, `clip.js` a `scroll.js` na odpovídající implementace v [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) a nastaví strategii rozdělení balíčků `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` a trvalá cesta pro proud událostí `I18N_WATCH_PATH` (`'/_i18n_watch'`) se exportují z výchozího vstupu:

- Před převodem souborů `.styl` se provede `stylCheck`
- Při převodu modulů `.js` obsahujících `$i18n` se směrem nahoru vyhledá složka komponenty `i18n/<from_lang>/_.nt` a zavolá se `i18nTransform`
- Vývojový server obsahuje vestavěné rozhraní pro kompilaci na vyžádání `/_i18n/<comp_key>/<lang>.js` a SSE odesílání pro sledování souborů `.nt`

### stylCheck a stylCompile

Importujte z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: zkontroluje, zda se v souborech končících na `/_.styl` nevyskytují pravidla `@import`; při zjištění odkazu mezi komponentami vyvolá strukturovanou chybu a doporučí import do souboru `_.js`
- `stylCompile(code, file_path, compress = false)`: nejprve provede `stylCheck` a poté pomocí [Stylus](https://stylus-lang.com/) zkompiluje kód na řetězec čistého CSS

### pluginLynxReload a lanIpFind

Importujte z `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: zaregistruje SSE koncový bod `RELOAD_PATH` (`'/_webc_reload'`), který po každé inkrementální kompilaci Lynxu bez chyb odešle hostitelskému klientovi `data: reload`
- `lanIpFind()`: vrátí první IPv4 adresu lokální sítě místního počítače (vyjma loopback), kterou lze použít ke skenování QR kódu nebo zadání ladící adresy na mobilním zařízení

### Nástroje a pluginy pro demonstrační web

Importujte z `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: v režimu vývoje demonstračního webu zachytí požadavky na `/ls/<lang>.json` a `/doc/<Comp>/<lang>.md` a dynamicky vrátí seznam komponent a dokumentaci
- Pomocné exporty: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
