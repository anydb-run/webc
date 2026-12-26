# @webc.site/rsbuild

[Rsbuild](https://rsbuild.dev/) kompilierings-innskakeling vir webc, styltoetser en algemene staselaai-generator.

Verantwoordelik vir Stylus-kompiliering en oor-komponent-stylbeperkingstoetse, die omskryf van `$i18n`-makros by komponent/demonstrasiegrense, die verskaffing van op-aanvraag-taalpakkette en SSE-live-verfris-interfaces tydens ontwikkeling, en die generering van tydens-uitvoering paaismapping en staselaai-kode.

## Gebruik

Voorbeeld van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer konfigurasie met WebC Stylus- en $i18n-kompilierings-innskakeling
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valideer komponent-stylreëls (@import oor komponente is verbied in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts = {})` genereer 'n volledige Rsbuild-konfigurasie-objek:

- `cwd`: projek se wortelkatalogus, standaard `process.cwd()`.
- `entry`: Rsbuild-invoerobjek, byvoorbeeld `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: uitvoerkatalogus, relatief tot `cwd`, standaard `'dist'`.
- `html_template`: pad na die bladsysjabloon, wat slegs aktief is wanneer die HTML-inprop nie gedeaktiveer is nie.
- `asset_prefix`: voorvoegsel vir hulpbronadresse; indien weggelaat, word Rsbuild se standaardwaarde gebruik.
- `clean_dist`: bepaal of die uitvoerkatalogus voor die bouproses skoongemaak moet word; standaard ingeskakel in produksiemodus.
- `flat_hash`: wanneer op `true` gestel, word hulpbronne na die uitvoerwortel versprei en word 12-karakter-inhoudhashes en die uitbreiding wat deur `flat_ext_li` aangedui word, gebruik. Demonstrasievoorskoue en webwerfkonstruksie gebruik hierdie modus.
- `single_bundle`: wanneer op `true` gestel, word asinchrone kodeblokke en ingeslote style gedeaktiveer, terwyl prente en ander hulpbronne na Data URL's omskakel word om 'n enkele afsonderlike pakket te genereer.
- `imports`: 'n mappery vir eksterne afhanklikhede; die sleutels is modulename of voorvoegsels wat met `/` eindig. Ooreenstemmende invoere word as oorspronklike ESM-eksterne invoere behou.
- `flat_ext_li`: die lys uitbreidings `[js, css, font, svg, png]` in `flat_hash`-modus, standaard `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: brontaal, standaard `zh`.
- `is_prod`: of produksiemodus aangeskakel word, standaard `false`. Wanneer aangeskakel, stel `mode: 'production'` in en oorplaag dit na die prop.
- `manifest` en `demo_manifest`: taalpakketlys vir produksiemodus, gebruik om `i18nReg` en `i18nDemo` te genereer.
- `define`: konstante-vervangingskaart vir die kompilasietyd.
- `disable_html`: wanneer op `true` gestel, skakel die HTML-prop af.
- `emit_manifest`: wanneer op `true` gestel, genereer die Rsbuild-lysbestand.
- `onI18n`: woorboek-opdatering-terugroep `onI18n(comp_key)`; indien oorgeslaan, word opdaterings deur SSE-omroep versprei.
- `extra_plugins`: lys van Rsbuild-proppe wat na die WebC-prop gevoeg word.
- `extra_alias`: padaliasse wat na die tydstelselaliasse gevoeg word en ingeboude toewysings kan oorskry.

Die konfigurasie gebruik vas die `web`-omgewing; tydens monitering word `.git`, `node_modules` en `i18n`-gids op enige vlak geïgnoreer.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` word vanaf die verstek-uitvoerpunt geëksporteer; alle velde kan oorgeslaan word. `cwd` is standaard `process.cwd()`, `from_lang` is standaard `zh`, `is_prod` is standaard `false`, en die lys is standaard 'n leë objek.

Die ontwikkelingsversoek-voorvoegsel `DEV_I18N_PREFIX` en gebeurtenisstroom-pad `I18N_WATCH_PATH` word vanuit `@webc.site/rsbuild/const.js` geëksporteer, naamlik `/_i18n/` en `/_i18n_watch`. Die prop se gedrag sluit in:

- Voer `stylCheck` uit voordat `.styl` omgeskakel word, en skakel daarna deur `@1-/stylus` om.
- Skakel `.pug`-sjaboone om na browserkant-DOM-opdateringsmodules.
- Skakel modules wat die `$i18n`-makro invoer om via `i18nFile` van `@webc.site/compile`, lokaliseer opwaarts die naaste `i18n/<from_lang>/_.nt`, en skeur outomaties af by die `demo/`-grens om te voorkom dat demobestande kruis komponenteie terme misbruik.
- In produksiemodus gaan hooftas terme deur `manifest` na `i18nReg`, en demotas terme deur `demo_manifest` na `i18nDemo`.
- Die ontwikkelingsbediener bied `/_i18n/<comp_key>/<lang>.js` op-eis-kompilering-afhandeling en `/_i18n_watch` SSE-stoot. Luister na `.nt`-lêerveranderings en roep dan `onI18n(comp_key)`; word weggelaat, versprei na SSE-kliënte.

### boot en runtimeMapBuild

Voer in vanaf `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Ontleed die werklike paaie van `@webc.site/rsbuild/css.js` en `@webc.site/pugc/rt.js`, en terug `{ alias, dl_map }`. `alias` word deur Rsbuild gebruik om tydens-uitvoering-inlede te ontleed; `dl_map` koppel modulenaam na `[laai-eindlêer, absolute pad]`.
- `i18nBootCode(opts)`: Genereer 'n taaltoetkodetekenreeks. `opts` ondersteun die volgende velde:
  - `ui_root`: Komponentmap, gebruik om `ui/$i18n/_.js` te lokaliseer.
  - `lang_li`: Verwysbare taallys.
  - `from_lang`: Brontaal; verstek 'n leë tekenreeks.
  - `lang_expr`: Uitdrukttekenreeks wat as aanvanklike taal ingevoer word; word weggelaat, word dit op tydstip van uitvoering opgespoor.
  - `lang_hash_li`: Heelwebwerf-taalpak-heslys; word ingevoer, genereer `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: Voorvoegsel vir taalpakke; verstek `'/'`.
  - `dev_watch`: Wanneer as `true` ingestel word, word `devWatch` uit `$i18n/dev.js` ingevoer en aan die warm-opdatering-gebeienstroom gekoppel.

### stylCheck en stylCompile

Ingevoer vanuit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Inspecteer of enige lêer wat met `/_.styl` eindig `@import`-reels bevat; wanneer 'n kruiskomponentverwysing gevind word, gooi 'n `[10, boodskap]`-gestruktureerde fout op en wys 'n wenk om in `_.js` in te voer.
- `stylCompile(code, file_path)`: Voer eers `stylCheck` uit en skakel dan deur `@1-/stylus` om na 'n CSS-tekenreeks wat inheemse insluiting behou. Ontwikkelingsvoorskou, webwerfopbou en komponentverspreiding deel almal hierdie ingangspunt.

### Stiel-invoeging en gebeurtenisstroom

- `css(txt, root = globalThis.document)`：Importeer vanuit `@webc.site/rsbuild/css.js`. Injekteer die stylteks in die gespesifiseerde dokument of Shadow Root, verwyder duplikate volgens die houer, en gee die geïnjekteerde `CSSStyleSheet` of `<style>`-element terug; gee `null` terug indien dit dupliseer of ongeldig is.
- `cssLoad(url, doc = globalThis.document)`：Injekteer 'n skakel na die stylblad by `url` in die dokument, verwyder duplikate volgens die adres, en gee die `<link>`-element of `null` terug.
- `sseHub()`：Importeer vanuit `@webc.site/rsbuild/sse.js` en gee `{ serve, broadcast, close }` terug. `serve(req, res)` neem die SSE-antwoord oor, `broadcast(data = 'reload')` stuur die boodskap na almal uit, en `close()` beëindig en skoonmaak alle kliënte.
