# @webc.site/rsbuild

En enhetlig uppsättning [Rsbuild](https://rsbuild.dev/)-plugins och utvecklingsservermiddleware för samordnat bygg av både [Lynx](https://lynxjs.org/) och webben.

Ansvarar för att ansluta Stylus-kompiletering och stilkontroll mellan komponenter, omvandla `$i18n`-makron i realtid, tillhandahålla gränssnitt för språkpackanfrågningar under utvecklingsfasen samt varmladdning vid filändringar, liksom resursindexgränssnitt för komponentvisningswebbplatsen.

## Användning

Exempel från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genererar en webbrsbuild-konfiguration med visningswebbplatsens utvecklingsmiddleware
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genererar en Lynx-rsbuild-konfiguration med SSE-omladdningskanal
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Verifierar komponentstilsregler (förbjuder korskomponent-@import i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Gränssnitt

### rsbuildConf

`await rsbuildConf(opts)` genererar ett komplett Rsbuild-konfigurationsobjekt:

- Allmänna alternativ: `cwd`, `target` (`'web'` eller `'lynx'`), `entry`, `out_dir` (standard: `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Webbexklusiva alternativ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- När `target: 'lynx'` är valt laddas [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin); `@webc.site/web`, `clip.js` och `scroll.js` omdirigeras automatiskt till respektive implementationer i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) och `all-in-one`-strategi för kodsplittring konfigureras

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` och den permanenta händelseströmsvägen `I18N_WATCH_PATH` (`'/_i18n_watch'`) exporteras från standardingången:

- Kör `stylCheck` innan `.styl`-konvertering
- Vid konvertering av `.js`-moduler som innehåller `$i18n` lokaliseras komponentens `i18n/<from_lang>/_.nt` genom att gå uppåt i mapptraden och `i18nTransform` anropas
- Utvecklingsservern har ett inbyggt kompileringsgränssnitt på begäran `/_i18n/<comp_key>/<lang>.js` samt SSE-push för `.nt`-filövervakning

### stylCheck och stylCompile

Importeras från `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerar alla filer som slutar med `/_.styl` för `@import`-regler; vid korskomponentreferens kastas ett strukturerat fel som pekar på import i `_.js`
- `stylCompile(code, file_path, compress = false)`: Kör först `stylCheck`, kompilerar därefter med [Stylus](https://stylus-lang.com/) till en ren CSS-sträng

### pluginLynxReload och lanIpFind

Importeras från `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registrerar SSE-endpunkten `RELOAD_PATH` (`'/_webc_reload'`) och skickar `data: reload` till värdklienten efter varje felfri inkrementell Lynx-kompilering
- `lanIpFind()`: Returnerar den första icke-loopback IPv4-lansnättsadressen på maskinen, så att mobila enheter kan skanna en QR-kod eller ange en felsökningsadress

### Verktyg och plugins för visningswebbplatsen

Importeras från `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Interceptarar `/ls/<lang>.json` och `/doc/<Comp>/<lang>.md` i visningswebbplatens utveckläge för att dynamiskt returnera komponentlistor och dokumentation
- Bihörande export: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
