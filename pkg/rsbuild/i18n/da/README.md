# @webc.site/rsbuild

Kompileringstilføjelse, stilkontrollant og fælles boot-codegenerator til webc med [Rsbuild](https://rsbuild.dev/).

Ansvarlig for at montere Stylus-kompilering og kontrol af stilbegrænsninger på tværs af komponenter, omskrive `$i18n`-makroer efter komponent-/demo-grænser, levere sprogpakker efter behov under udvikling samt SSE-grænseflader til hot refresh, og generere runtime-sti-mapping og boot-kode.

## Brug

Eksemplet stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer konfiguration med WebC Stylus- og $i18n-kompileringstilføjelser
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valider komponentstilregler (forhindrer @import mellem komponenter i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts = {})` genererer et komplet Rsbuild-konfigurationsobjekt:

- `cwd`: Projektets rodmappe, standardværdi er `process.cwd()`.
- `entry`: Rsbuilds indgangsobjekt, f.eks. `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Outputmappe relativt `cwd`, standardværdi er `'dist'`.
- `html_template`: Stien til sideskabelonen, gælder kun når HTML-pluginet ikke er deaktiveret.
- `asset_prefix`: Præfiks til ressourceadresser; hvis udeladt, bruges Rsbuilds standardværdi.
- `clean_dist`: Om outputmappen skal ryddes før build, standardmæssigt aktiveret i produktionsmodus.
- `flat_hash`: Når den sættes til `true`, placeres ressourcer fladt i outputroden med 12-tallige indholdshashes og de suffikser, der angives i `flat_ext_li`. Denne tilstand bruges til demo-forhåndsvisning og site-build.
- `single_bundle`: Når den sættes til `true`, deaktiveres asynkrone kodeblokke og inline-stile, og billeder m.fl. ressourcer konverteres til Data URL'er, så der genereres en enkelt offlinepakke.
- `imports`: Kortlægning af eksterne afhængigheder. Nøglerne er modulnavne eller præfikser med `/` i enden; matchende imports beholdes som native ESM-eksterne imports.
- `flat_ext_li`: Liste over filendelser `[js, css, font, svg, png]` i `flat_hash`-tilstand, standard `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Kildesprog, standard `zh`.
- `is_prod`: Om produktionstilstand er aktiveret, standard `false`. Når aktiveret sættes `mode: 'production'`, som sendes videre til pluginnet.
- `manifest` og `demo_manifest`: Manifest over sprogpakker i produktionstilstand, bruges til at generere `i18nReg` og `i18nDemo`.
- `define`: Tabel over kompileringstidskonstantsubstitutioner.
- `disable_html`: Når sat til `true`, deaktiveres HTML-pluginnet.
- `emit_manifest`: Når sat til `true`, genereres en Rsbuild-manifestfil.
- `onI18n`: Callback ved ordbogsopdatering `onI18n(comp_key)`; udelades den, sendes opdateringen via SSE-broadcast.
- `extra_plugins`: Liste over Rsbuild-plugins, der tilføjes efter WebC-pluginnet.
- `extra_alias`: Stialiaser, der tilføjes efter køretidsaliaserne og kan overskrive de indbyggede mappinger.

Konfigurationen bruger fast `web`-miljøet; under overvågning ignoreres `.git`, `node_modules` og `i18n`-mapper på alle niveauer.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksporteres fra standardindgangen; alle felter kan udelades, `cwd` har standard `process.cwd()`, `from_lang` standard `zh`, `is_prod` standard `false`, og manifesterne er som standard tomme objekter.

Udviklingsanmodningspræfikset `DEV_I18N_PREFIX` og hændelsesstrømsstien `I18N_WATCH_PATH` eksporteres fra `@webc.site/rsbuild/const.js` og er henholdsvis `/_i18n/` og `/_i18n_watch`. Pluginadfærden omfatter:

- Før transformering af `.styl` udføres `stylCheck`, hvorefter der kompileres via `@1-/stylus`.
- Kompilerer `.pug`-skabeloner til DOM-opdateringsmoduler til browsersiden.
- Transformerer moduler, der importerer `$i18n`-makroen, via `i18nFile` fra `@webc.site/compile`; der søges opad efter den nærmeste `i18n/<from_lang>/_.nt`, og ved `demo/`-mappegrænsen afskæres automatisk for at forhindre, at demofiler ved en fejl bruger komponentens egne ordbogsopslag.
- I produktionstilstand kompileres hovedpakkens ordbogsopslag via `manifest` til `i18nReg`, og demopakken via `demo_manifest` til `i18nDemo`.
- Udviklingsserveren tilbyder on-demand-kompileringsendpointet `/_i18n/<comp_key>/<lang>.js` og SSE-push via `/_i18n_watch`. Når ændringer i `.nt`-filer overvåges, kaldes `onI18n(comp_key)`; udelades den, broadcastes der til SSE-klienter.

### boot og runtimeMapBuild

Importér fra `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Opløser de rigtige stier til `@webc.site/rsbuild/css.js` og `@webc.site/pugc/rt.js` og returnerer `{ alias, dl_map }`. `alias` bruges af Rsbuild til at opløse køretidsimporter, og `dl_map` mapper modulnavne til `[downloadfilnavn, absolut sti]`.
- `i18nBootCode(opts)`: Genererer en kodestreng til sprogbootstrapping. `opts` understøtter følgende felter:
  - `ui_root`: Komponentmappe, bruges til at lokalisere `ui/$i18n/_.js`.
  - `lang_li`: Liste over tilgængelige sprog.
  - `from_lang`: Kildesprog, standard tom streng.
  - `lang_expr`: Udtryksstreng, der sendes ind som startsprog; udelades den, detekteres sproget af køretiden.
  - `lang_hash_li`: Liste over sprogpakkehashes for hele sitet; når den sendes ind, genereres `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: Præfiks for sprogpakker, standard `'/'`.
  - `dev_watch`: Når sat til `true`, importeres `devWatch` fra `$i18n/dev.js`, og der oprettes forbindelse til hændelsesstrømmen for hot reload.

### stylCheck og stylCompile

Importér fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerer, om alle filer, der ender på `/_.styl`, indeholder `@import`-regler; ved krydsreference mellem komponenter kastes en struktureret fejl `[10, message]` med en henvisning til at importere i `_.js`.
- `stylCompile(code, file_path)`: Udfører først `stylCheck` og kompilerer derefter via `@1-/stylus` til en CSS-streng med bevaret native nesting. Denne indgang bruges fælles af udviklingspreview, sitebuild og komponentdistribution.

### Stilinjektion og hændelsesstrøm

- `css(txt, root = globalThis.document)`：Importeres fra `@webc.site/rsbuild/css.js`. Indsprøjter styleteksten i det angivne dokument eller Shadow Root, fjerner duplikater pr. container og returnerer den indsprøjtede `CSSStyleSheet` eller `<style>`-element. Returnerer `null`, hvis indholdet er duplikeret eller ugyldigt.
- `cssLoad(url, doc = globalThis.document)`：Indsprøjter et link til et styleblad med den angivne `url` i dokumentet, fjerner duplikater pr. adresse og returnerer `<link>`-elementet eller `null`.
- `sseHub()`：Importeres fra `@webc.site/rsbuild/sse.js` og returnerer `{ serve, broadcast, close }`. `serve(req, res)` overtager SSE-svaret, `broadcast(data = 'reload')` udsender en besked, og `close()` afslutter og rydder alle klientforbindelser.
