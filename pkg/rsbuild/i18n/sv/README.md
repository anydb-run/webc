# @webc.site/rsbuild

En kompileringsutökning, stilinspektor och gemensam bootstrappningsgenerator för [Rsbuild](https://rsbuild.dev/) riktad mot webc.

Ansvarar för att montera Stylus-kompilering och stilbegränsningskontroll mellan komponenter, skriva om `$i18n`-makron enligt komponent-/demonstrationsgränser, tillhandahålla språkpaket vid behov under utvecklingsfasen samt SSE-gränssnitt för het uppdatering, och generera körningstidssökvägsmappning och bootstrappningskod.

## Användning

Exempel från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generera konfiguration med WebC Stylus- och $i18n-kompileringsutökningar
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Verifierar komponentstilsregler (förbjuder korskomponent-@import i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Gränssnitt

### rsbuildConf

`rsbuildConf(opts)` genererar ett komplett Rsbuild-konfigurationsobjekt:

- Allmänna alternativ: `cwd`, `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Utdata- och sidalternativ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` samt händelseflödessökvägen `I18N_WATCH_PATH` (`'/_i18n_watch'`) och hjälpfunktionerna `compDirFind` och `devLangLoad` exporteras från standardingången:

- Kör `stylCheck` innan `.styl`-konvertering
- Vid konvertering av `.js`-moduler som innehåller `$i18n` lokaliseras den närmaste `i18n/<from_lang>/_.nt` uppåt (och trunkas automatiskt vid `demo/`-katalogens gräns för att förhindra att demonstrationsfiler oavsiktligt använder termer från komponentens huvudkropp)
- I produktionsläge kompileras termer i huvudpaketet via `manifest` till `i18nReg`, medan termer i demonstrationspaketet kompileras via `demo_manifest` till `i18nComp`; utvecklingsservern har ett inbyggt gränssnitt för kompilering vid behov under `/_i18n/<comp_key>/<lang>.js` samt SSE-pushar för övervakning av `.nt`-filer

### boot och runtimeMapBuild

Importera från `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：parsa `@webc.site/i18n` och den inbyggda CSS-injektorns verkliga sökväg, och returnera synkront Rsbuilds `alias` samt `dl_map` för `dl`-byggning
- `i18nBootCode(opts)`: genererar delad `langConf` samt bootstrappningskod för utvecklingsövervakning under `/_i18n_watch`

### stylCheck och stylCompile

Importeras från `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerar alla filer som slutar med `/_.styl` för `@import`-regler; vid korskomponentreferens kastas ett strukturerat fel som pekar på import i `_.js`
- `stylCompile(code, file_path, compress = false)`: Kör först `stylCheck`, kompilerar därefter med [Stylus](https://stylus-lang.com/) till en ren CSS-sträng
