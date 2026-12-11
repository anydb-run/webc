# @webc.site/rsbuild

Kompilacijski dodatak, provjeravač stilova i generator zajedničkog početnog koda za [Rsbuild](https://rsbuild.dev/) namijenjen webcu.

Zadužen je za spajanje kompilacije Stylusa i provjere stilskih ograničenja između komponenti, preoblikovanje makroa `$i18n` prema granicama komponenti/demonstracija, pružanje jezičnih paketa po potrebi tijekom faze razvoja te SSE sučelja za vruće osvježavanje, a također generira preslikavanje putanja u vrijeme izvršavanja i početni kod.

## Korištenje

Primjer iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generira konfiguraciju s dodacima za kompilaciju WebC Stylusa i $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Provjerava pravila komponentinskih stilova (zabrana međukomponentne @import u _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Sučelje

### rsbuildConf

`rsbuildConf(opts)` generira potpuni objekt konfiguracije Rsbuilda:

- Opće opcije: `cwd`, `entry`, `out_dir` (zadano `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcije za izlaz i stranice: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, putanja tijeka događaja `I18N_WATCH_PATH` (`'/_i18n_watch'`) te pomoćne funkcije `compDirFind` i `devLangLoad` izvoze se iz zadane ulazne točke:

- Prije pretvorbe `.styl` pokreće `stylCheck`
- Pri pretvaranju `.js` modula koji sadrži `$i18n`, traži se najbliži `i18n/<from_lang>/_.nt` iznad trenutne lokacije (a na granici direktorija `demo/` pretraživanje se automatski prekida kako bi se spriječilo da datoteke demonstracija pogrešno koriste izraze same komponente)
- U produkcijskom načinu izrazi iz glavnog paketa kompiliraju se putem `manifest` u `i18nReg`, a izrazi iz demonstracijskog paketa putem `demo_manifest` u `i18nComp`; razvojni poslužitelj ugrađuje sučelje za kompilaciju po potrebi `/_i18n/<comp_key>/<lang>.js` i SSE isporuke za praćenje datoteka `.nt`

### boot i runtimeMapBuild

Uvozi se iz `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：razrješava stvarne putanje modula `@webc.site/i18n` i ugrađenog ulagača CSS-a te istodobno vraća Rsbuildove `alias` i `dl_map` za izgradnju s `dl`
- `i18nBootCode(opts)`: generira zajednički `langConf` i početni kod za razvojno praćenje `/_i18n_watch`

### stylCheck i stylCompile

Uvozi se iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Provjerava jesu li u svim datotekama koje se završavaju s `/_.styl` prisutna pravila `@import`; prilikom otkrivanja međukomponentnih referenci baca strukturiranu grešku uz preporuku da se uvozi u `_.js`
- `stylCompile(code, file_path, compress = false)`: Prvo pokreće `stylCheck`, zatim koristi [Stylus](https://stylus-lang.com/) za kompilaciju u čisti CSS string
