# @webc.site/rsbuild

Een compileplugin, stijlenchecker en gedeelde bootstrapper voor webc op basis van [Rsbuild](https://rsbuild.dev/).

Verantwoordelijk voor het koppelen van Stylus-compilatie en de controle op stijlenbeperkingen tussen componenten, het herschrijven van `$i18n`-macros op basis van component- en demogrenzen, het aanbieden van taalpakketten on-demand en een SSE-hot-reload-interface tijdens de ontwikkeling, en het genereren van runtime-padtoewijzingen en bootstrapcode.

## Gebruik

Voorbeeld uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer een configuratie met WebC Stylus- en $i18n-compilatieplugins
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valideer componentstijlregels (geen cross-component @import in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interface

### rsbuildConf

`rsbuildConf(opts = {})` genereert een volledig Rsbuild-configuratieobject:

- `cwd`: de projectrootmap, standaard `process.cwd()`.
- `entry`: het Rsbuild-entryobject, bijvoorbeeld `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: de uitvoermap, relatief aan `cwd`, standaard `'dist'`.
- `html_template`: het pad naar de paginatemplate, alleen van toepassing als de HTML-plugin niet is uitgeschakeld.
- `asset_prefix`: het voorvoegsel voor resource-URL's; als dit wordt weggelaten, wordt de standaardwaarde van Rsbuild gebruikt.
- `clean_dist`: bepaalt of de uitvoermap vóór de build wordt opgeschoond, standaard ingeschakeld in productiemodus.
- `flat_hash`: als op `true` gezet, worden resources plat in de root van de uitvoer geplaatst, met een 12-karakter content-hash en de door `flat_ext_li` opgegeven extensies. Dit patroon wordt gebruikt voor demo-voorvertoningen en site-builds.
- `single_bundle`: als op `true` gezet, worden asynchrone codeblokken en geïnspecteerde stijlen uitgeschakeld en worden afbeeldingen en andere resources omgezet naar Data URL's, zodat een enkel offlinepakket wordt gegenereerd.
- `imports`: een mappentabel voor externe afhankelijkheden. De sleutels zijn modulenaamen of prefixen die eindigen op `/`; overeenkomende imports blijven behouden als native ESM-externe imports.
- `flat_ext_li`: de extensielijst `[js, css, font, svg, png]` in de `flat_hash`-modus, standaard `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: de brontaal, standaard `zh`.
- `is_prod`: of de productiemodus wordt ingeschakeld, standaard `false`. Bij inschakeling wordt `mode: 'production'` gezet en doorgegeven aan de plugins.
- `manifest` en `demo_manifest`: de taalpakket-manifesten in productiemodus, gebruikt voor het genereren van `i18nReg` en `i18nDemo`.
- `define`: een tabel voor compileertijd-constantvervanging.
- `disable_html`: als op `true` gezet, wordt de HTML-plugin uitgeschakeld.
- `emit_manifest`: als op `true` gezet, wordt een Rsbuild-manifestbestand gegenereerd.
- `onI18n`: callback voor woordenboekupdates `onI18n(comp_key)`; als weggelaten, wordt de refresh via een SSE-omroep verzonden.
- `extra_plugins`: een lijst met Rsbuild-plugins die na de WebC-plugins worden toegevoegd.
- `extra_alias`: padaliassen die na de runtime-aliassen worden toegevoegd en de ingebouwde mappen kunnen overschrijven.

De configuratie gebruikt vast de `web`-omgeving; bij het luisteren worden `.git`, `node_modules` en `i18n`-mappen op elk niveau genegeerd.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` wordt geëxporteerd vanuit het standaardentrypoint. Alle velden kunnen worden weggelaten: `cwd` is standaard `process.cwd()`, `from_lang` is standaard `zh`, `is_prod` is standaard `false`, en de manifesten zijn standaard lege objecten.

De ontwikkelingsverzoekprefix `DEV_I18N_PREFIX` en het eventstreampad `I18N_WATCH_PATH` worden geëxporteerd vanuit `@webc.site/rsbuild/const.js`, respectievelijk `/_i18n/` en `/_i18n_watch`. Het gedrag van de plugin omvat:

- Vóór het converteren van `.styl`-bestanden wordt `stylCheck` uitgevoerd, waarna compilatie via `@1-/stylus` plaatsvindt.
- `.pug`-templates worden gecompileerd naar browser-side DOM-updatemodules.
- Via `i18nFile` uit `@webc.site/compile` worden modules die de `$i18n`-macro importeren geconverteerd. Het dichtstbijzijnde `i18n/<from_lang>/_.nt` wordt opwaarts gelokaliseerd en automatisch afgekapt bij de grens van de `demo/`-map, zodat demo-bestanden niet per ongeluk termen uit de component zelf buiten hun context gebruiken.
- In productiemodus worden de termen van het hoofdpakket via `manifest` gecompileerd tot `i18nReg`, en de termen van het demopakket via `demo_manifest` tot `i18nDemo`.
- De development server biedt een on-demand compileerinterface op `/_i18n/<comp_key>/<lang>.js` en een SSE-push op `/_i18n_watch`. Na wijzigingen in `.nt`-bestanden wordt `onI18n(comp_key)` aangeroepen; als deze wordt weggelaten, wordt een omroep naar de SSE-clients verzonden.

### boot en runtimeMapBuild

Importeren vanuit `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: lost de werkelijke paden van `@webc.site/rsbuild/css.js` en `@webc.site/pugc/rt.js` op en geeft `{ alias, dl_map }` terug. `alias` wordt door Rsbuild gebruikt om runtime-imports op te lossen; `dl_map` mapt modulenaamen naar `[downloadnaam, absoluut pad]`.
- `i18nBootCode(opts)`: genereert een tekenreeks met taal-opstartcode. `opts` ondersteunt de volgende velden:
  - `ui_root`: de componentmap, gebruikt om `ui/$i18n/_.js` te lokaliseren.
  - `lang_li`: een lijst met beschikbare talen.
  - `from_lang`: de brontaal, standaard een lege tekenreeks.
  - `lang_expr`: een expressietekenreeks die als initiële taal wordt doorgegeven; als weggelaten, wordt de taal door de runtime gedetecteerd.
  - `lang_hash_li`: een lijst met hashes van de taalpakketten voor de hele site. Als meegegeven, wordt `setPacks(lang_base, lang_hash_li)` gegenereerd.
  - `lang_base`: het voorvoegsel voor taalpakketten, standaard `'/'`.
  - `dev_watch`: als op `true` gezet, wordt `devWatch` geïmporteerd uit `$i18n/dev.js` en verbonden met de hot-reload-eventstream.

### stylCheck en stylCompile

Geïmporteerd uit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: controleert of alle bestanden die eindigen op `/_.styl` `@import`-regels bevatten. Bij cross-component-referenties wordt een gestructureerde fout `[10, message]` geworpen met een hint om de import in `_.js` op te nemen.
- `stylCompile(code, file_path)`: voert eerst `stylCheck` uit en compileert vervolgens via `@1-/stylus` naar een CSS-tekenreeks die de oorspronkelijke nesting behoudt. Deze entrypoint wordt gedeeld door dev-voorvertoningen, site-builds en componentdistributie.

### Stijlinjectie en eventstream

- Geïmporteerd uit `@webc.site/rsbuild/css.js`. Injecteert de stijltekst in het opgegeven document of Shadow Root, dedupeert per container en geeft het geïnjecteerde `CSSStyleSheet`- of `<style>`-element terug; bij duplicaat of ongeldige invoer wordt `null` teruggegeven.
- Injecteert in het document een stylesheetlink die naar `url` wijst, dedupeert per adres en geeft het `<link>`-element of `null` terug.
- `sseHub()`：Geïmporteerd uit `@webc.site/rsbuild/sse.js`, geeft `{ serve, broadcast, close }` terug. `serve(req, res)` neemt de SSE-respons over, `broadcast(data = 'reload')` zendt berichten uit naar alle clients, en `close()` beëindigt en wist alle clients.
