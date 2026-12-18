# @webc.site/cli

La komandlinia ilo `webc`, responda por ĝenado de komponentaj skelegoj, varma-ŝarĝa zorgado, duŝtapa konstruado de sendependaj Web-komponentoj, sen-NPM komponenta elŝuto kaj instalo, plurlingva traduk-kompilado kaj statika prezenreta konstruo.

Ĉiu subkomando estas samtempe eksportata kiel modulo laŭ sia vojo kaj povas esti programvokebla en Node- aŭ Bun-skriptoj.

## Instali

Instalu la tutmondan komandlinian ilon (foje necesas unue instali [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uzi

Kreu kaj antaŭrigardu unu komponenton aŭ la tutan prezentan retejon:

```sh
# Generu komponenton, stilojn, vortaro-enojn kaj demonstran ŝablonon sub ui/Alert
webc new Alert

# Lanĉu la evoluigan servilon de la tuta komponenta kolektaj prezenta retejo
webc dev

# Lanĉu la debugan servilon por unu komponento
webc dev Copy
```

Rulu `webc add api` por instali la defaŭltajn agordojn por retejaj petoj, verifkodoj kaj ensalutaj popusfenestroj. Ĉiu modulo partoprenanta la komencan agordon konservas sian propran `default.js`; post lokaj modifoj, ripeta instalado konservas tiujn ŝanĝojn. Uzado de `--force` superverkas lokajn modifojn. Vidu [Tuta reteja komenca agordo](https://webc.site/zh/ui/api) por detaloj.

En du paŝoj konstruu sendependan komponenton kaj elŝutu ĝin al la celda direktorio.

```sh
# Unua paŝo: kompilu ui/ al elŝutebla komponento legebla, uzanta relativajn vojojn kaj sen npm-dependecoj (dist/dl)
webc dl

# Dua paŝo: el dist/dl generu kunpremitajn, retaj URL-importeblojn por CDN/npm-publikigo (dist/pub)
webc pub

# Elŝutu Copy kaj ĝiajn dependajn komponentojn el la defaŭlta npm-CDN al src/ui (sen ŝanĝi package.json)
webc add Copy

# Elŝutu laŭbezone nur specifitajn lingvojn kaj agordu propran fonton aŭ elira dosierujon
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Traduku kaj konstruu prezenrejon aŭ lingvopakuon:

```sh
# Kontrolu la sintakson de .nt kaj plenumu inkrementajn tradukojn per @i18n.site/sdk
webc tran

# Nur kompilu lingvopakaĵojn al dist/i18n
webc i18n

# Konstruu sendependan prezenrejon (samekstate eksportu la /c/-retpakojn de komponentoj kaj la per-komponente mallaŭde ŝargitajn demonstrajn lingvopakuojn); loke povas lanĉi antaŭrigardon
webc site --preview
```

## Komandliniaj parametroj

### `new <name>`

Generu pure funkciajn komponentajn skelegojn en la indikita komponenta direktorio, samtempe kreante `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` kaj `demo/i18n/<from>/_.nt`.

- `<name>`: deviga pozicia parametro, la nomo de la komponento
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`: fonta lingvokodo, defaŭlte `zh`

### `dev [comp]`

Lanĉu izolan zorgan servilon por sola komponento aŭ la prezenrejan disvolvan servilon.

- `[comp]`: opcia komponentnomo; se ĝi estas preterlasita, lanĉiĝas la prezentservilo por la tuta retejo
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--site-dir`: dosierujo de la fontkodo de la prezentretaĵo, defaŭlte `site`
- `--conf, -c`: Vojo al la reja konfigurdosiero; defaŭlte oni legas `<site-dir>/site.nt`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--ext`: Superŝovu la etendaĵon de reja vojigado
- `--port`: la Web-debuga haveno, defaŭlte `3000`
- `--host`: aŭskulta hostadreso, defaŭlte `127.0.0.1`

### `dl`

Unua paŝo de konstruado: kompilu la komponentan dosierujon al legebla, sendependa ESM-dosierujo sen npm-dependecoj (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, la komuna funkciatempo `_/` kaj `manifest.json`).

- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--out`: elira dosierujo, defaŭlte `dist/dl`
- `--tran`: antaŭ la konstruado plenumu inkrementajn tradukojn per `tran`, defaŭlte `false`

### `pub`

Dua paŝo de konstruado: legu nur la elirujon `dl` kaj generu du-tavolan publikigan pakaĵon, kies radika dosierujo enhavas kunpremitan `<Comp>.js` (kun enlinia CSS, deduplikita kaj dividita `svg/<hash>.js`, kaj komponent-specifa dosierujo `i18n/<Comp>/<lang>.js`), kune kun subdosierujo `dl/`.

- `--dl`: dosierujo de la rezulto de la unua paŝo, defaŭlte `dist/dl`
- `--out`: elira dosierujo por la publikiga pakaĵo, defaŭlte `dist/pub`
- `--name`: nomo de la generita `package.json`-pakaĵo, defaŭlte `@webc.site/ui`
- `--ver`: specifu la version de la pakaĵo; se ĝi estas preterlasita, legu la `package.json` de la nuna labora dosierujo aŭ uzu `0.1.0` kiel rezervon

### `add <comp..>`

Elŝutu el la unu-paŝaj produktoj `dl` komponentojn sen npm-dependecoj kaj iliajn transdonitajn dependecojn al la celudirektorio, sen modifi la hejstron `package.json`, kaj konservu `cache.csv` en la elira dosierujo por protekti lokajn mane modifitajn dosierojn (se troviĝas lokaj ŝanĝoj, ili estas defaŭlte preterlasataj kaj ne superverŝataj).

- `<comp..>`: devigaj poziciaj parametroj; akcepteblas komponentnomoj (`Copy`), pakaĵaj identigiloj kun skopo (`@scope/pkg@ver/Comp`) aŭ retaj URL-oj
- `--from, --src`: Fonto de la komponento; subtenas NPM-paknomon, lokan direktorion aŭ malproksiman HTTP-adreson; defaŭlte `@webc.site/ui`
- `-o, --out`: celdosierujo por skribo, defaŭlte `src/ui`
- `--lang`: specifu liston de lingvokodoj por elŝuto (la fonta lingvo ĉiam restas; se ĝi estas preterlasita, elŝutuĝas ĉiuj disponeblaj lingvoj)
- `--force`: se ekzistas lokaj mane modifitaj dosieroj, devige superverŝu ilin, defaŭlte `false`

Multlingvaj komponentoj dependas de `$i18n/_.js` per relativa importado. `webc dl` kompilas la enirpunkton de la komponento, la helpajn JS-modulojn referencitajn de la enirpunkto kaj la makron `$i18n` en `default.js`. `webc add` aŭtomate instalas la modulon; por individua instalado, uzu `webc add '$i18n'`. Post publikigo al CDN, ĝi korespondas al `$i18n.js`.

### `site [mode]`

Elektu konstrumodon per `webc site app`, `webc site page` aŭ `webc site s3`. Se omesita, konstruu `page`. En la deponejo oni povas uzi `bun site` anstataŭ `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` taŭgas por poŝtelefonaj WebView-oj. La enirejo uzas ruton de la formo `#/zh/doc/dev`. Paĝodataj, demonstradoj, terminoj kaj kodaj dependoj estas ĉiuj enpakigitaj en unu JS. Stiloj estas enkonstruitaj en la pakaĵo, kun sistemaj tiparoj. La komercaj interfaĉoj ankoraŭ estas provizataj de la aplikaĵo.
- `page` deplojas la tutan `page/` al la radiko de la retejo. Ĉiu ruto defaŭlte generas `index.html` en la koncerna subdirektorio; aliro al `/zh/doc/dev` permesas legi antaŭrenderigitajn dokumentojn. Retaj transiroj ŝarĝas JSON-on laŭbezone. Konservataj estas 404, RSS, retmapo, ikonoj kaj la komponenta pakaĵo `/c/`.
- `s3` unue alŝutas objektojn sub `assets/` al sendependa rimeda domajno laŭ la Content-Type markita en `mime.json`, kaj poste publikigas `www/`. La rimeda domajno devas permesi transdomajnajn legojn de la ĉefa retejo, kaj la agado de kukoj de la ĉefa retejo devas ekskludi la rimedan domajnon. HTML- kaj SEO-dosieroj restas sur la ĉefa retejo.

Skribu la publikigajn agordojn en `site/site.nt`; kiam oni ŝanĝas modon, sendu nur la modan nomon.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` estas la komuna elira radika direktorio por la tri modoj. `ui_dir` specifas la direktorion de la komponenta biblioteko, kaj `from` specifas la fontan lingvon.
- `page.prefix` specifas la vojon de rimedoj, defaŭlte `/a/`. Post ŝanĝo al `/static/`, rimedoj ankaŭ estos skribitaj en `page/static/`.
- `s3.prefix` aldonu la sendependan rimedan domajnon kaj vojon. Anstataŭigu la ekzemplan domajnon antaŭ publikigo. Se `s3.extensionless` estas metita al `false`, la originalaj finaĵoj de diversaj dosieroj konserviĝos.
- Ambaŭ retpaĝaj modoj povas agordi `ext: .html` por konservi la paĝan finaĵon, kaj agordi `cdn_out` por specifan apartan eliran direktorion por rimedoj. La elira direktorio estas solvata relative al la labora direktorio; dum konstruado ĝi estas purigita, do uzu specialan direktorion.
- Agordante `tran: true` ĉe la supra nivelo, oni povas ruli inkrementan tradukadon antaŭ konstruado; defaŭlte ĝi estas malŝaltita.

`publish` indikas JS-agordan dosieron en la sama direktorio kiel `site.nt`, ŝargatan dum konstruado. La sekvanta ekzemplo igas Page enpaki dependojn kaj igas S3 ŝargi specifan version de `icode` de jsDelivr. Se ankaŭ Page uzas la saman mapadon, aldonu `page: { importmap }` al la eksportata objekto.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- La ŝlosiloj de `importmap` povas precize kongrui kun moduloj, aŭ per pakprefikso finiĝanta per `/` kongrui kun subvojoj. La valoro de prefiksa mapado ankaŭ devas finiĝi per `/`. Se mapado estas preterlasita, oni uzas lokajn dependojn por enpakigo. App ĉiam enpakas dependojn.
- Defaŭlte nur skribas sur diskon. Por alŝuti dum konstruado, aldonu al la `s3` en la JS-agordo `async upload(key, buf, mime)`. Skribu `buf` senŝanĝe en la objekton respondan al `prefix + key`, kun Content-Type metita al `mime`. La konstruilo atendos ĝis la alŝuto finiĝos; se la alŝuto malsukcesas, oni devas ĵeti eraron. La revena valoro ne partoprenas en la nomado.
- La rimeda nomo devenas de la hako de la fina enhavo. La konstruilo unue prilaboras referencitajn dosierojn, poste reskribas la referencojn kaj kalkulas la hako de la supraj dosieroj. Se fragmentoj formas cirklon, la konstruado malsukcesas kaj listigas la referencan ĉenon.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` aŭ `-c` specifas la retejan agordan dosieron; defaŭlte oni legas `site/site.nt`.
- `--preview` post konstruado ekigas antaŭrigardan servon; la aŭskulta adreso estas decidata de `preview.host` kaj `preview.port`.

### `i18n`

Skenu ĉiujn komponentajn terminojn en la dosierujo kaj kompilu lingvopakaĵojn, moduligitaj laŭ komponentoj en evoluiga reĝimo aŭ resumitaj laŭ enhavaj hakoj en produktiga reĝimo.

- `--dir`: listo de skenindaj dosierujoj, defaŭlte `['ui']`
- `--from`: fonta lingvokodo por rezervvaloro, defaŭlte `zh`
- `--mode`: kompileja reĝimo; akcepteblas `prod` kaj `dev`, defaŭlte `prod`
- `--suffix`: sufikso de dosiernomoj por produktaj pakaĵoj; se ĝi estas malplena, eliru senmodifajn haknomojn, defaŭlte `.js`
- `--out`: loka elira dosierujo, defaŭlte `dist/i18n`
- `--s3`: alŝutu produktajn lingvopakaĵojn al objekta konservilo kaj skribu la revenajn ligilojn en `lang_map`, defaŭlte `false`
- `--tran`: antaŭ la kompilado voku `tran` por traduki terminojn, defaŭlte `false`
- `--include-demo`: ĉu inkluzivi terminojn el la dosierujo `demo`, defaŭlte `false`

### `tran`

Unue kontrolu per [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) la sintakson de unu-tavolaj `.nt`-dosieroj kaj interpolaciaj variabloj, poste voku [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) por traduki terminojn kaj dokumentojn.

- `--dir`: listo de dosierujoj por tradukado; se ĝi estas malplena kaj ekzistas `i18n.nt`, plenumu laŭ la reguloj de la agorddosiero
- `-c, --conf`: specifu la vojon al la agorddosiero de la tasko
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `-t, --to`: specifu liston de celaj lingvokodoj; akcepteblas komo-separitaj valoroj aŭ pluraj parametroj
- `--api-conf`: vojo al la agorddosiero de la modela interfaĉo (defaŭlte legu `I18N_API_CONF` aŭ la sisteman agorddosierujon `i18n.site/api.nt`)
- `-j, --jobs`: maksimuma nombro de samtempaj tradukaj taskoj
- `--theirs`: kiam ekzistas Git-konfliktaj markoj, antaŭe uzu la enigitan flankon, defaŭlte `false`
- `--purge`: forvuŝu la tradukbuferon de la celdosierujo kaj eliru sen peti la tradukan interfaĉon, defaŭlte `false`
- `--check`: antaŭ la tradukado kontrolu la strukturon de `.nt`; uzu `--no-check` por preterlasi ĝin, defaŭlte `true`
- --plain: devige al linia eligo de la tradukprogreso; defaŭlte la progresobendo estas aŭtomate refreŝigata en la terminalo, defaŭlta valoro `false`
- --quiet: malŝaltas la rektan elgon de la tradukprogreso, defaŭlta valoro `false`
- `--retry`：Nombro da aŭtomataj reprovaj raŭdoj por plitradukado, kiam iuj dosieroj malsukcesas, defaŭlte `3`

## Programada interfaco

La moduloj de subkomandoj troviĝas en `@webc.site/cli/cmd/`. La defaŭlta eksportita funkcio akceptas opcian objekton aŭ parametrojn laŭ pozicio; la parametroj estas nomitaj laŭ serpenta formo de la korespondaj komandliniaj opcioj.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, generas komponentan direktorion kaj revenigas ĝian absolutan vojon.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`; defaŭlte `comp` estas malplena, `port` estas `3000`, kaj `host` estas `127.0.0.1`. Ĝi revenigas `{ web, url }`; en reĝimo de la tuta retejo, ĝi ankaŭ enhavas normaligitan `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; defaŭlte la eligo estas `dist/dl`, kaj ĝi revenigas `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; defaŭlte ĝi legas el `dist/dl`, eligas al `dist/pub`; la pakaĵnomo estas `@webc.site/ui`. Ĝi revenigas `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`; defaŭlte la fonto estas `@webc.site/ui` kaj la eligo estas `src/ui`. `fetchFn` povas anstataŭigi retajn petojn, kaj `cdn_li` specifas liston de CDN-gastigantoj. Ĝi revenigas `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`; defaŭlte ĝi skanas `['ui']`, la reĝimo estas `prod`, kaj la eligo estas `dist/i18n`. Ĝi revenigas `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` estas vera, ĝi revenigas `{ cleared }`; alie ĝi revenigas la tradukrezultojn de la SDK. `on_progress(ev)` akceptas progresajn eventojn; la eventkampoj inkluzivas `kind`, `done`, `total`, `hit`, `fail`, `out` kaj `msg`. La modulo ankaŭ eksportas `progressRender(plain, out)`, kiu revenigas funkcion por renderyi la progreson.
- `cmd/site.js`: `site(cwd)` revenigas retejan konstruad-taskon kun konfiguritaj tradukaj kaj komponentpublikigaj reagonaj funkcioj; oni povas plu ĉenigi agordojn kaj voki `build()`.

La defaŭltaj valoroj de opcioj estas koncentritaj en `@webc.site/cli/const.js`, inkluzive de `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` kaj `DEFAULT_RETRY`.

## Agorddosieroj

### Agordo de tradukaj taskoj `i18n.nt`

Kiam oni rulas `webc tran` sen specifita `--dir`, oni serĉas `i18n.nt` en la labora dosierujo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: vojo aŭ ŝablono por la skeninda `i18n`-dosierujo
- `from`: fonta lingvokodo
- `to`: listo de celaj lingvokodoj; se ĝi estas preterlasita, traduku al ĉiuj subtenataj lingvoj

La agorddosiero de la modela interfaĉo `api.nt`, la terminaro `i18n.term.nt` kaj la mekanismo de tradukbufero estas unue administritaj de [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Ĉirkaŭvariaĵoj por alŝuto al objekta konservilo

Kiam oni rulas `webc i18n --s3`, per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) oni alŝutas lingvopakaĵojn laŭ la enhava hako. `--suffix` decidas, ĉu skribi objekton kun finaĵo aŭ sen finaĵo.
