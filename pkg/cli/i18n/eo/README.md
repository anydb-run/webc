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

Konstruu sendependan komponenton sen npm-dependecoj per du paŝoj kaj elŝutu ĝin al la celudirektorio:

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

### `site`

Konstruu eldonableblan statikan komponentan prezenrejon, eldonante plurlingvan HTML-on, `/ls/<lang>.json`, sendependajn demonstrajn lingvopakuojn `/i18n/demo/<Comp>/<lang>.js` kaj la /c/-retpublikan komponentpakuon.

- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--site-dir`: dosierujo de la fontkodo de la prezentretaĵo, defaŭlte `site`
- `--conf, -c`: Vojo al la reja konfigurdosiero; defaŭlte oni legas `<site-dir>/site.nt`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--ext`: Etendaĵo de vojigaj ligiloj (ekz. `.html` aŭ nulaĵo)
- `--out`: elira dosierujo, defaŭlte `dist/site`
- `--suffix`: sufikso de dosiernomoj por lingvopakaĵoj kun enhavaj hakoj, defaŭlte `.js`
- `--s3`: Per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) alŝutu la produktajn lingvopakuojn de la ĉefa reko al objekta konservilo; defaŭlte `false`
- `--tran`: Antaŭ la konstruado plenumu `tran`-kromtradukon (se en la radika direktorio ekzistas `i18n.nt`, plene traduku laŭ ĝiaj reguloj); defaŭlte `false`
- `--preview`: Post la konstruado lanĉu lokan HTTP-antaŭrigardan servon (kun 404-refalo); defaŭlte `false`
- `--port`: havennumero por la loka antaŭrigardo, defaŭlte `4173`
- `--host`: hostadreso por la loka antaŭrigardo, defaŭlte `127.0.0.1`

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

Kiam `--s3` estas ŝaltita, lingvopakaĵoj estas alŝutataj al objekta konservilo per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) laŭ iliaj enhavaj hakoj; `--suffix` determinas, ĉu la objekto skribiĝu kun etendaĵo aŭ sen sufikso.
