# @webc.site/cli

`webc` komandlinila ilumo, kiu prizorgas skafoldan generadon de komponentoj, ĝustigadon per varm-ĝisdatigo, duŝtapan konstruadon de sendependaj retkomponentoj, komponent-sinkronigon bazitan sur Git kaj relativaj vojsimbolligiloj, plurlingvan traduk-kompiladon kaj konstruadon de statika demonstracia retstacio.

La konstruskripto uzas la retejan interfacon per `@webc.site/site`. La agordo por projekta kontrolo estas importita el `@webc.site/cli/knip.js`.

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
# Paŝo 1: Kompili ui/ en elŝuteblajn komponentojn legeblajn, kun relativaj vojoj, konservantajn necesajn eksterajn dependecojn (dist/dl)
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

# Konstrui kaj antaŭrigardi statikan retejon
webc site --preview
```

## Komandliniaj parametroj

### Krei retejon

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Uzu `--local /path/to/webc` por ligi lokan ilarkeston. Komponentoj estas simbole ligitaj el la sama fontkodo; senrete rulu `bun run add --no-pull`. Kiam vi bezonas komponentliston kaj detalajn paĝojn, aldonu `ui` al `--pages`. Novaj komponentoj estas defaŭlte malnetoj; vi povas unue sencimigi per `webc dev Alert`.

### `new <name>`

La unua litero decidas la tipon de skafaldo. Ekzistantaj katalogoj ne estas superkovritaj.

- `webc new motionCurve` uzas la malgrandkamelan nomadon, generas puran skriptan eniron `_.js` kaj provizore neeldonatan `i18n/<from>/README.md`.
- `webc new Alert` uzas la grandkamelan nomadon, generas komponentan eniron, stilon, priskriban dokumenton, komponentan artikolon kaj sendepan demonstradon.

- `<name>`: deviga pozicia parametro, la nomo de la komponento
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`：fontlingvo; defaŭlte sekvas la `from` de la retejo, kaj se ne agordita uzas `zh`
- `--cat`: skribas la kategorian nomon en `site/compGroup.js`. Defaŭlte, iloj kun malgranda-kama nomigo estas asignitaj al `cat_js`, kaj komponantoj kun granda-kama nomigo al `cat_ui`. Adaptantoj kun la sufikso `.api` sekvas la komponanton kun la sama nomo.

### `check`

`webc check` kaj la commit-hoko uzas la samajn stilojn, kodajn normojn, komponantajn dependecojn, molajn ligojn kaj Knip-kontrolojn. La komponanta prezentaĵejo kontrolas, ĉu publikaj komponantoj kaj iliaj demonstradoj dependas de skizoj. Kaj dum kreado kaj dum kontrolado de komponantoj, ĝi legas la aron `GROUP_LI` en `site/compGroup.js`; nomoj en komentoj ne estas konsiderataj registritaj.

- `import-cycle` listigas fermitajn ciklojn formitajn per statikaj importoj kaj re-ekspordoj. Dinamikaj importoj, vokoj de `require` kaj rimedoj legataj laŭ la originala teksto aŭ adreso ne partoprenas en la taksado.
- `import-layer` indikas referencojn trans tavoloj. Komponantoj ne rajtas referenci la retejon, la backend-on aŭ la konstruajn ilojn; la retejo ne rajtas rekte referenci la backend-on; kaj ilujoj ne rajtas referenci la retejan projekton aŭ la backend-on. Dinamikaj importoj ankaŭ respektas ĉi tiujn limojn.

La `knip.config.js` en la projektradika dosierujo importas komunan agordon el `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registras la efektive ekzistantajn konstruajn enirojn kaj la vidojn ebligitajn per itineroj. Knip identigas testojn per `bun test` en `package.json`. Nur post ebligo de komponenta prezentado oni listigas komponentojn kaj demonstrajn enirojn kiel sendependajn modulojn. Utilaj funkcioj ankoraŭ devas havi realajn vokantojn.

### `dev [comp]`

Lanĉi izolitan sencimigan servilon por unuopa komponento aŭ evoluan servilon por la elmontra retejo. Se `--from` ne estas donita, oni uzas la fontlingvon de la retejo; sendependaj komponentbibliotekoj defaŭlte uzas `zh`.

- `[comp]`: opcia komponentnomo; se ĝi estas preterlasita, lanĉiĝas la prezentservilo por la tuta retejo
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--site-dir`: dosierujo de la fontkodo de la prezentretaĵo, defaŭlte `site`
- `--conf, -c`: Vojo al la reja konfigurdosiero; defaŭlte oni legas `<site-dir>/site.nt`
- `--from`：fontlingvo; defaŭlte sekvas la `from` de la retejo, kaj se ne agordita uzas `zh`
- `--port`: la Web-debuga haveno, defaŭlte `3000`
- `--host`: aŭskulta hostadreso, defaŭlte `127.0.0.1`

### `dl`

Laŭ `i18n/<from>/README.md` de la fontlingvo determini la publikigan staton. Komponantoj kun `publish: false` ne eniras la elŝutan pakaĵon. Kiam publikaj komponantoj rekte aŭ nerekte dependas de malnetoj, la komando eraras antaŭ ol malplenigi la eligdosierujon kaj listigas la dependan ĉenon.

Kompili publikigeblajn komponantojn en legeblajn sendependajn ESM-dosierujojn, konservante necesajn eksterajn dependecojn (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, komunan rultempon `_/` kaj `manifest.json`).

- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`：fontlingvo; defaŭlte sekvas la `from` de la retejo, kaj se ne agordita uzas `zh`
- `--out`: elira dosierujo, defaŭlte `dist/dl`
- `--tran`: antaŭ la konstruado plenumu inkrementajn tradukojn per `tran`, defaŭlte `false`

### `pub`

Laŭ dosiernomoj kaj resumoj en `dl/manifest.json` legi la elŝutan pakaĵon, ignorante dosierojn ekster la manifeston. Ĉesigi kiam mankas dosiero, la vojo estas nevalida aŭ la resumo ne kongruas. Generi dunivelan publikigan pakaĵon, kies radika dosierujo enhavas kunpremitan `<Comp>.js` (enlinia CSS, sen-duobligita disigita `svg/<hash>.js`, unukomponanta dosierujo `i18n/<Comp>/<lang>.js`) kaj `dl/` subdosierujon.

- `--dl`: dosierujo de la rezulto de la unua paŝo, defaŭlte `dist/dl`
- `--out`: elira dosierujo por la publikiga pakaĵo, defaŭlte `dist/pub`
- `--name`: nomo de la generita `package.json`-pakaĵo, defaŭlte `@webc.site/ui`
- `--ver`: specifu la version de la pakaĵo; se ĝi estas preterlasita, legu la `package.json` de la nuna labora dosierujo aŭ uzu `0.1.0` kiel rezervon

### `add [comp..]`

En la gepatra dosierujo de la gastiga projekto aŭtomate klonas aŭ tiras kun rapida antaŭenigo la deponejon `webc` (defaŭlte `../webc`), skanas la fontotekston de la projekto, la agorditajn stilojn kaj la ebligitajn enkonstruitajn vidojn, kaj ligas la bezonatajn komponentojn kaj iliajn transitivajn dependaĵojn per relativaj vojoj kiel simbolaj ligiloj al la dosierujo `ext` de `site.nt`. Purigante la simbolajn ligilojn, oni uzas la saman aron da eniroj. Se en la laborejo ekzistas nekomititaj ŝanĝoj, oni preterlasas la tiron. Se la tiro malsukcesas, oni raportas eraron; per `--no-pull` oni povas eksplicite elekti la lokan kopion.

- `[comp..]`: elektebla pozicia argumento; se omitita, aŭtomate skanas la projektojn citaĵojn; se specifita, starigas vojsimbolligojn laŭ la donitaj komponentoj kaj iliaj transaj dependecoj
- `--ext, --out`：cela dosierujo; anstataŭigas la `ext` de la retejo, kaj se ne agordita uzas `ext/webc`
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
- `page` deploys the entire `page/` to the site root. Servilo devas mapi `/zh/doc/dev` al `/zh/doc/dev.html`. Saltoj ene de la retejo ŝarĝas JSON laŭbezone. Konservi 404, RSS, retejmapon kaj ikonojn. Generi la `/c/` komponantan pakaĵon nur kiam la komponanta montrado estas ebligita kaj ekzistas publikigeblaj komponantoj.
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
- `page` povas agordi `cdn_out` por specifi apartan eligdosierujon por rimedoj. La eligdosierujo estas solvita relative al la labordosierujo. Bonvolu uzi dediĉitan dosierujon; post sukcesa konstruo ĝi estos tute anstataŭigita.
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

La produkta konstruo filtradas lokajn kaj eksterajn komponentojn laŭ la fontlingvaj priskriboj; kiam ĝi skanas la projektradikan dosierujon, ĝi same ekskludas malnetojn. Eksplicita specifo de malneta dosierujo kaŭzas eraron. La evoluiga vortaro povas enhavi malnetojn sed ne povas esti alŝutita. La komando eligas la mapadon de lingvoj al dosiernomoj.

- `--dir`: listo de skenindaj dosierujoj, defaŭlte `['ui']`
- `--from`：fontlingvo; defaŭlte sekvas la `from` de la retejo, kaj se ne agordita uzas `zh`
- `--mode`：kompila reĝimo; subtenas `prod`, `comp` kaj `dev`; defaŭlte `prod`
- `--suffix`: sufikso de dosiernomoj por produktaj pakaĵoj; se ĝi estas malplena, eliru senmodifajn haknomojn, defaŭlte `.js`
- `--out`: loka eligdosierujo, implicita en evoluiga reĝimo `.cache/i18n`, implicita en aliaj reĝimoj `dist/i18n`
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
