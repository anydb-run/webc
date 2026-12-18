# @webc.site/rsbuild

WebC skirta [Rsbuild](https://rsbuild.dev/) kompiliavimo papildinys, stilių tikrintuvas ir bendrojo pradžios kodo generatorius。

Atsakingas už Stylus kompiliavimo ir tarp komponentų taikomų stilių apribojimų tikrinimo prijungimą, `$i18n` makro perrašymą pagal komponentų ir demonstracijų ribas, kalbos paketų teikimą poreikio principu kūrimo metu bei SSE karštojo atnaujinimo sąsajos suteikimą, taip pat už paleidimo metu naudojamų kelių žemėlapių ir pradžios kodo generavimą。

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Sukurti konfigūraciją su WebC Stylus ir $i18n kompiliavimo papildiniais
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Patikrinti komponentų stilių taisykles (draudžiama @import tarp komponentų _.styl failuose)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Sąsaja

### rsbuildConf

`rsbuildConf(opts = {})` sukuria visą Rsbuild konfigūracijos objektą:

- `cwd`: projekto šakninis katalogas, pagal nutylėjimą `process.cwd()`.
- `entry`: Rsbuild įėjimo objektas, pvz., `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: išvesties katalogas, nurodomas santykinai su `cwd`, pagal nutylėjimą `'dist'`.
- `html_template`: puslapio šablono kelias, galioja tik tada, kai HTML papildinys nėra išjungtas.
- `asset_prefix`: išteklių adresų priešdėlis; jį praleidus naudojama Rsbuild numatytoji vertė.
- `clean_dist`: nurodo, ar prieš kuriant reikia išvalyti išvesties katalogą; gamybos režimu pagal nutylėjimą įjungta.
- `flat_hash`: nustatytas į `true`, išteklius išdėlioja į išvesties šaknį, naudojant 12 skaitmenų turinio maišą ir `flat_ext_li` nurodytą plėtinį. Šis režimas naudojamas peržiūrai ir svetainės kūrimui.
- `single_bundle`: nustatytas į `true`, išjungia asinchroninius kodų blokus ir integruotus stilius, o paveikslėlius bei kitus išteklius paverčia Data URL, sukuriant vieną neprisijungimo paketą.
- `imports`: išorinių priklausomybių žemėlapis; raktai yra modulių pavadinimai arba priešdėliai su galiniu `/`, o atitinkami importai paliekami kaip natūralūs ESM išoriniai importai.
- `flat_ext_li`: `[js, css, font, svg, png]` plėtinių sąrašas `flat_hash` režime, pagal nutylėjimą `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: šaltinė kalba, pagal nutylėjimą `zh`.
- `is_prod`: ar įjungtas gamybos režimas, pagal nutylėjimą `false`. Įjungus nustatomas `mode: 'production'` ir perduodamas įskiepžiui.
- `manifest` ir `demo_manifest`: gamybos režimo kalbos paketų sąrašas, naudojamas generuojant `i18nReg` ir `i18nDemo`.
- `define`: kompiliavimo metu konstantų pakeitimo lentelė.
- `disable_html`: nustatant `true` išjungiamas HTML įskiepžis.
- `emit_manifest`: nustatant `true` generuojamas Rsbuild sąrašo failas.
- `onI18n`: žodyno atnaujinimo atgalinis kvietimas `onI18n(comp_key)`; praleidus atnaujinimas transliuojamas per SSE.
- `extra_plugins`: Rsbuild įskiepžių sąrašas, pridedamas po WebC įskiepžių.
- `extra_alias`: takelio aliasai, pridedami po bėgimo metu aliasų ir galintys perrašyti įterptus atitikmenis.

Konfigūracija fiksuotai naudoja `web` aplinką, o stebint ignoruojami `.git`, `node_modules` ir bet kurio lygio `i18n` katalogai.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksportuojamas iš numatytojo įėjimo taško, visi laukai gali būti praleisti, `cwd` numatytasis – `process.cwd()`, `from_lang` numatytasis – `zh`, `is_prod` numatytasis – `false`, manifestas numatytasis – tuščias objektas.

Kūrimo užklausų priešdėlis `DEV_I18N_PREFIX` ir įvykių srauto kelias `I18N_WATCH_PATH` eksportuojami iš `@webc.site/rsbuild/const.js` ir atitinkamai yra `/_i18n/` bei `/_i18n_watch`. Įskiepio elgesys apima:

- Prieš konvertuojant `.styl` vykdoma `stylCheck`, o tada kompiliuojama per `@1-/stylus`.
- `.pug` šablonai kompiliuojami į naršyklės pusės DOM atnaujinimo modulius.
- Naudojant `@webc.site/compile` funkciją `i18nFile` konvertuojami moduliai, importuojantys `$i18n` makro, aukštyn ieškoma artimiausio `i18n/<from_lang>/_.nt`, o `demo/` katalogo ribose konvertavimas automatiškai nutraukiamas, kad demonstraciniai failai netyčia nenaudotų komponento pagrindinių terminų už savo ribų.
- Gamybos režimu pagrindinio paketo terminai kompiliuojami per `manifest` į `i18nReg`, o demonstracinio paketo terminai kompiliuojami per `demo_manifest` į `i18nDemo`.
- Kūrimo serveris teikia `/_i18n/<comp_key>/<lang>.js` kompiliavimo pagal poreikį sąsają ir `/_i18n_watch` SSE transliaciją. Aptikus `.nt` failo pakeitimus iškviečiama `onI18n(comp_key)`; nepateikus parametro pranešimas transliuojamas visiems SSE klientams.

### boot ir runtimeMapBuild

Importuoti iš `@webc.site/rsbuild/boot.js`：

- `runtimeMapBuild()`: nustato tikruosius `@webc.site/rsbuild/css.js` ir `@webc.site/pugc/rt.js` kelius ir grąžina `{ alias, dl_map }`. `alias` naudojamas Rsbuild paleidimo laiko importams iššifrinti, o `dl_map` modulio pavadinimą atitina į `[atsisiunčiamo failo pavadinimas, absoliutus kelias]`.
- `i18nBootCode(opts)`: sugeneruoja kalbos paleidimo kodo eilutę. `opts` palaiko šiuos laukus:
  - `ui_root`: komponentų katalogas, naudojamas nustatyti `ui/$i18n/_.js` vietą.
  - `lang_li`: prieinamų kalbų sąrašas.
  - `from_lang`: šaltinio kalba, pagal nutylėjimą – tuščia eilutė.
  - `lang_expr`: pradinę kalbą perduodanti išraiškos eilutė; nepateikus ją nustato paleidimo laikas.
  - `lang_hash_li`: visos svetainės kalbos paketų maišų sąrašas; jį pateikus sugeneruojama `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: kalbos paketų priešdėlis, pagal nutylėjimą – `'/'`.
  - `dev_watch`: nustatytas į `true`, iš `$i18n/dev.js` importuojama `devWatch` ir prijungiama prie karšto atnaujinimo įvykių srauto.

### stylCheck ir stylCompile

Importuojama iš `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: patikrina, ar visuose failuose, baigiančiuose `/_.styl`, nėra `@import` taisyklių; aptikus komponentus viršijančią nuorodą išmetama struktūruota klaida `[10, message]` ir siūloma importuoti `_.js` faile.
- `stylCompile(code, file_path)`: pirmiausia vykdoma `stylCheck`, o tada per `@1-/stylus` kompiliuojama į CSS eilutę, išlaikančią originalią įdėtą struktūrą. Ši įėjimo taškas bendra kūrimo peržiūrai, svetainės sukūrimui ir komponentų platinimui.

### Stilių įterpimas ir įvykių srautas

- `css(txt, root = globalThis.document)`: importuojama iš `@webc.site/rsbuild/css.js`. Įterpia stilių tekstą į nurodytą dokumentą arba Shadow Root, pašalina dubliuotes pagal konteinerį, grąžina įterptą `CSSStyleSheet` arba `<style>` elementą; pakartojus ar esant negaliojančiam įrašui – grąžina `null`.
- `cssLoad(url, doc = globalThis.document)`: įterpia į dokumentą stilių lapo nuorodą, nukreipiančią į `url`, pašalina dubliuotes pagal adresą, grąžina `<link>` elementą arba `null`.
- `sseHub()`: importuojama iš `@webc.site/rsbuild/sse.js`, grąžina `{ serve, broadcast, close }`. `serve(req, res)` perima SSE atsakymą, `broadcast(data = 'reload')` transliuoja pranešimą, `close()` baigia veikimą ir išvalo visus klientus.
