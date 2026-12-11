# @webc.site/rsbuild

Et kompileringstillelegg, stilkontrollør og generer for felles oppstartskode for [Rsbuild](https://rsbuild.dev/) retta mot webc.

Står for montering av Stylus-kompilering og kontroll av stilavgrensingar mellom komponentar, omskriving av `$i18n`-makroar etter komponent- og demogrenser, levering av språkpakkar ved behov under utvikling og SSE-grensesnitt for varmoppdatering, samt generering av køyretidspatarmapping og oppstartskode.

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer konfigurasjon med WebC Stylus- og $i18n-kompileringstillelegg
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kontroller komponentstilreglar (forbod mot @import på tvers av komponentar i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts)` lagar eit komplett Rsbuild-konfigurasjonsobjekt:

- Generelle alternativ: `cwd`, `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Alternativ for utdata og side: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, hendingstraumspaten `I18N_WATCH_PATH` (`'/_i18n_watch'`) og hjelpefunksjonane `compDirFind` og `devLangLoad` blir eksporterte frå standardinngangen:

- `stylCheck` blir køyrt før `.styl`-filar blir konverterte
- Når `.js`-modular som inneheld `$i18n` blir konverterte, blir den nærmaste `i18n/<from_lang>/_.nt`-fila lokalisert oppover (og automatisk avskoren ved grensa til `demo/`-katalogen for å hindre at demofiler feilaktig nyttar oppføringar frå sjølve komponenten på tvers av grenser)
- I produksjonsmodus blir oppføringane i hovudpakka kompilerte til `i18nReg` via `manifest`, medan oppføringane i demopakka blir kompilerte til `i18nComp` via `demo_manifest`; utviklingstenaren har innebygd eit grensesnitt for kompilering ved behov under `/_i18n/<comp_key>/<lang>.js` og SSE-varsel for overvaking av `.nt`-filer

### boot og runtimeMapBuild

Importer frå `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：løyser dei sanne stiane til `@webc.site/i18n` og den innebygde CSS-injeksjonsmodulen, og returnerer synkront Rsbuild `alias` og `dl_map` for `dl`-bygging
- `i18nBootCode(opts)`: Genererer felles `langConf` og oppstartskode for utviklingsovervaking under `/_i18n_watch`

### stylCheck og stylCompile

Importer frå `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerer om alle filar som sluttar på `/_.styl`, inneheld `@import`-reglar. Dersom det blir funne referansar på tvers av komponentar, kastar ein ein strukturert feil og viser kor ein skal importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: Køyrr først `stylCheck` og kompiler deretter til ei rein CSS-streng med [Stylus](https://stylus-lang.com/)
