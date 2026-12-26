# @webc.site/cli

`webc` komandlinila ilumo, kiu prizorgas skafoldan generadon de komponentoj, ĝustigadon per varm-ĝisdatigo, duŝtapan konstruadon de sendependaj retkomponentoj, komponent-sinkronigon bazitan sur Git kaj relativaj vojsimbolligiloj, plurlingvan traduk-kompiladon kaj konstruadon de statika demonstracia retstacio.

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

Duŝtapa konstruado de sendependaj komponentoj, aŭ sinkronigo de vojsimbolligitaj komponentoj el la `webc`-depono en la gepaŭra katalogo.

```sh
# Unua paŝo: kompilu ui/ al elŝutebla komponento legebla, uzanta relativajn vojojn kaj sen npm-dependecoj (dist/dl)
webc dl

# Dua paŝo: el dist/dl generu kunpremitajn, retaj URL-importeblojn por CDN/npm-publikigo (dist/pub)
webc pub

# Klone aŭ ĝisdatigu ../webc en la gepaŭra katalogo, skanu la projektojn citaĵojn kaj vojsimbolligu la komponentojn kaj iliajn transajn dependecojn al ext/webc
webc add

# Vojsimbolligu specifitajn komponentojn, aŭ praterigu git pull kaj re uzu la lokalan depon
webc add Copy --no-pull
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

La unua litero decidas la tipon de skafaldo. Ekzistantaj katalogoj ne estas superkovritaj.

- `webc new motionCurve` uzas la malgrandkamelan nomadon, generas puran skriptan eniron `_.js` kaj provizore neeldonatan `i18n/<from>/README.md`.
- `webc new Alert` uzas la grandkamelan nomadon, generas komponentan eniron, stilon, priskriban dokumenton, komponentan artikolon kaj sendepan demonstradon.

- `<name>`: deviga pozicia parametro, la nomo de la komponento
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--cat`: la kategorinomo skribata en `site/compGroup.js` (kamelo-skribo defaŭlte atribuiĝas al `cat_js`)

### `check`

Kunune plenumi la kontrolon de stilai unuoj, la deponejan statikan normogardaĵon, la simboliga-ligilan kontrolon de `ext/webc` (kiam ekzistas, kontrolata laŭ la gepatra dosierujo `../webc/ui`) kaj `knip`. Je escepto, eliru per ne-nula stato.

### `dev [comp]`

Lanĉu izolan zorgan servilon por sola komponento aŭ la prezenrejan disvolvan servilon.

- `[comp]`: opcia komponentnomo; se ĝi estas preterlasita, lanĉiĝas la prezentservilo por la tuta retejo
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--site-dir`: dosierujo de la fontkodo de la prezentretaĵo, defaŭlte `site`
- `--conf, -c`: Vojo al la reja konfigurdosiero; defaŭlte oni legas `<site-dir>/site.nt`
- `--from`: fonta lingvokodo, defaŭlte `zh`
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

### `add [comp..]`

Aŭtomate klone aŭ rapide trena la `webc`-deponon en la gepaŭra katalogo de la gastiga projekto (defaŭlte `../webc`), skanu la projektojn fontkodojn kaj la internajn vidpunktojn aktivigitajn per `site.nt`, poste vojsimbolligu la necesezajn komponentojn kaj iliajn transajn dependecojn per relativaj vojoj al `ext/webc`. Se la laborspaco enhas nesubmititajn ŝanĝojn aŭ oni estas senrete, la loka kopio estas konservata kaj la vojsimbolligo-sinkronigo daŭras.

- `[comp..]`: elektebla pozicia argumento; se omitita, aŭtomate skanas la projektojn citaĵojn; se specifita, starigas vojsimbolligojn laŭ la donitaj komponentoj kaj iliaj transaj dependecoj
- `--ext, --out`: celkatalogo de eksteraj komponentoj, defaŭlte `ext/webc`
- `--from`: rekte indiku la lokalan `ui`-katalogon, praterigu `git clone` kaj `git pull`
- `--repo`: la adreso de la Git-depono uzata por kloni `webc`, defaŭlte `https://atomgit.com/anydb/webc.git`
- `--site-dir`: por skani retsitajn agordojn kaj enirejn aktivigintajn internajn vidpunktojn, defaŭlte `site`
- `--pull` / `--no-pull`: ĉu plenumi `git pull` kiam la gepaŭra katalogo jam enhavas la `webc`-deponon, defaŭlte `true`
- `--list`: elstarigu la vojsimbolligitajn komponentojn kaj iliajn statojn
- `--check`: kontrolo ĉu ekzistas pendarantaj, eraraj aŭ konfliktantaj vojsimbolligiloj; ĉe ekzcepicio eliras per ne-nula stato
- `--prune`: forigu la vojsimbolligilojn, kiujn ne plu citas la projekta fontkodo aŭ transaj dependecoj

La komponentoj uzantaj plurajn lingvojn dependas de `$i18n/_.js` per relativaj enporto. `webc dl` kompilas la enirpunktojn de komponentoj, la aŭksilajn JS-modulojn cititajn de la enirpunktoj kaj la `$i18n`-makrojn en `default.js`. `webc add` aŭtomate ligas tiun modulon kaj ĝiajn transajn dependecojn; por ligi ĝin sole, uzu `webc add '$i18n'`; post eldonado al CDN, ĝi korespondas al `$i18n.js`.

### `site [mode]`

Elektu konstrumodon per `webc site app`, `webc site page` aŭ `webc site s3`. Se omesita, konstruu `page`. En la deponejo oni povas uzi `bun site` anstataŭ `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` taŭgas por poŝtelefonaj WebView-oj. La enirejo uzas ruton de la formo `#/zh/doc/dev`. Paĝodataj, demonstradoj, terminoj kaj kodaj dependoj estas ĉiuj enpakigitaj en unu JS. Stiloj estas enkonstruitaj en la pakaĵo, kun sistemaj tiparoj. La komercaj interfaĉoj ankoraŭ estas provizataj de la aplikaĵo.
- `page` deplojas la tutan `page/` al la radiko de la retejo. La servilo devas mapos `/zh/doc/dev` al `/zh/doc/dev.html`. Ligoj ene de la retejo ŝargas JSON laŭ bezono. Konservu 404, RSS, la retejan mapon, ikonojn kaj la `/c/` komponentan pakon.
- `s3` konstruas nur en la memoro. La domajno de rimedoj liveras hashecajn rimedojn kaj la enhavon de `<hash>.md`, dum la ĉefa retejo liveras retpaĝojn, indeksojn kaj retejmapojn. La domajno de rimedoj devas permesi al la ĉefa retejo aliri ĝin transdomajne. La ĉefpaĝo uzas `index.html`, dum aliaj paĝoj rekte uzas objektklavojn kiel `zh` kaj `zh/doc/dev`. Malnovaj ligiloj al `/zh/` estas 301-remitataj al `/zh`, konservante la serĉparametrojn.

Ambaŭ retaj reĝimoj publikigas [llms.txt](https://llmstxt.org/) kaj `sitemap.xml` en la radmaŝo de la retejo. La modelo elektas la lingvon el `/llms.txt` kaj poste serĉas la respondan Markdown-korpon en `/zh/llms.txt`. Serĉiloj bezonas nur submeti `/sitemap.xml`, kiu listigas la gzip-pecojn por ĉiu lingvo. La korpo-adreso de `page` havas la formon `/zh/doc/dev.md`; la korpo-adreso de `s3` konsistas el `s3.prefix` kaj la dosiernomo. Bonvolu certigi, ke la korpo estas publike legebla.

Skribu la publikigajn agordojn en `site/site.nt`, kie `url` servas por generi la normajn adresojn kaj la absolutajn ligojn en la indekso.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` specifas la radan eligan direktorion por `page` kaj `app`. `from` specifas la fontan lingvon uzatan dum skanado de paĝoj kaj tradukado.
- `lang.default` estas la lingvo uzata kiam la lingvo de la vizitanto ne kongruas, defaŭlte `en`; ĝi devas esti lingvo subtenata de la retejo; `lang.order` difas la preferan ordon de la lingva menuo.
- Kiam la traduko de publikigita paĝo mankas, estas malplena, aŭ estas markita kiel manuskripto, la konstruo listigas ĉiujn mankantajn erojn unufoje kaj konservas la lastan publikigadan direktorion.
- `page.prefix` specifas la vojon de rimedoj, defaŭlte `/a/`. Post ŝanĝo al `/static/`, rimedoj ankaŭ estos skribitaj en `page/static/`.
- `s3.prefix` aldonu la sendependan rimedan domajnon kaj vojon. Anstataŭigu la ekzemplan domajnon antaŭ publikigo. Se `s3.extensionless` estas metita al `false`, la originalaj finaĵoj de diversaj dosieroj konserviĝos.
- `page` povas agordi `cdn_out` por aparta eliga direktorio de rimedoj. La eliga direktorio estas interpretata relative al la labordirektorio kaj estos purigita dum konstruado; do uzu apartan direktorion.
- Agordante `tran: true` ĉe la supranivela nivelo, oni povas ruli inkrementan tradukadon antaŭ loka konstruado. En la reĝimo S3, nur ekzistantaj tradukoj estas legataj.

`publish.js` kaj `site.nt` troviĝas en la sama katalogo kaj estas ŝarĝataj dum la konstruado. La jena ekzemplo igas Page pakaĵi la dependaĵojn, tiel ke S3 ŝarĝu la specifitan version de `lang` el jsDelivr. Se Page ankaŭ uzas la saman mapadon, aldonu `page: { importmap }` al la eksportata objekto.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- La ŝlosiloj de `importmap` povas precize kongrui kun moduloj, aŭ per pakprefikso finiĝanta per `/` kongrui kun subvojoj. La valoro de prefiksa mapado ankaŭ devas finiĝi per `/`. Se mapado estas preterlasita, oni uzas lokajn dependojn por enpakigo. App ĉiam enpakas dependojn.
- En `publish.js` agordu `s3.publish(assets, pages)`. La konstruilo kolektas la plenan manifeston en memoro kaj atendas la finiĝon de la publikiga kromfunkcio. Ambaŭ objektoj uzas vojojn kiel ŝlosilojn kaj `[Buffer, MIME-tipo]`n kiel valorojn. Se kromfunkcio ne estas agordita, nur konstruas.
- S3 generas kaj kompresas HTML laŭ lingvo. Paĝoj ŝargas stilojn, importajn mapojn kaj negocajn skriptojn tra la fiksa `/B.js`. Multlingvaj ligiloj estas skribitaj en la retsituma mapo.
- Publikige, agordu `Content-Type` laŭ la tipo de objekto. Unue alŝutu la haŝitajn resursojn. Dum la unua konekto, skribu unue `B.js`, poste la ordinara paĝo kaj la ĉefpaĝo. En sekvaj publikoj, ŝaltu `B.js` post la ĉefpaĝo. Por `/B.js`, agoru `Cache-Control: no-store`, kaj faru ke la CDN kaj la servlaborfadenoj subiru la kaŝmemoron.
- `webc site s3 --preview` rekte servas paĝojn kaj statikajn rimedojn el memoro kaj preterlasas la publikigan kromfunkcion. Krom la kra vojo, adresoj kun fina / redirektas per 301 al adresoj sen fina /, konservante la enketajn parametrojn.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, defaŭlte `comp` estas malplena, `port` estas `3000`, `host` estas `127.0.0.1`. Retornas `{ web, url }`; la tuta reteja reĝimo inkluzivas ankaŭ la normalizitan `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; defaŭlte la eligo estas `dist/dl`, kaj ĝi revenigas `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; defaŭlte ĝi legas el `dist/dl`, eligas al `dist/pub`; la pakaĵnomo estas `@webc.site/ui`. Ĝi revenigas `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klone aŭ trenu la `webc`-deponon en la gepaŭra katalogo kaj vojsimbolligu komponentojn kaj transajn dependecojn per relativaj vojoj, revenas `{ created, skipped, repo, action }`; ankaŭ eksportas `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` kaj statokonstatojn `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`; defaŭlte ĝi skanas `['ui']`, la reĝimo estas `prod`, kaj la eligo estas `dist/i18n`. Ĝi revenigas `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` estas vera, ĝi revenigas `{ cleared }`; alie ĝi revenigas la tradukrezultojn de la SDK. `on_progress(ev)` akceptas progresajn eventojn; la eventkampoj inkluzivas `kind`, `done`, `total`, `hit`, `fail`, `out` kaj `msg`. La modulo ankaŭ eksportas `progressRender(plain, out)`, kiu revenigas funkcion por renderyi la progreson.
- `cmd/site.js`: `site(cwd)` revenigas retejan konstruad-taskon kun konfiguritaj tradukaj kaj komponentpublikigaj reagonaj funkcioj; oni povas plu ĉenigi agordojn kaj voki `build()`.

La defaŭtaj valoroj de la optoj kolektiĝas en `@webc.site/cli/const.js`, inkluzive `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` kaj `DEFAULT_RETRY`.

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
