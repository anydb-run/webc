# @webc.site/cli

`webc` komandlinia ilo, kiu prizorgas la generadon de komponentaj skeletoj, varman ĝisdatigon kaj debugadon, du-paŝan konstruadon de sendependaj retkomponentoj, instalon kaj elŝuton de komponentoj sen npm, multlingvan tradukadon kaj kompilon, kaj produktan pakaĵadon por Web kaj Lynx.

Ĉiu subkomando estas samtempe eksportata kiel modulo laŭ sia vojo kaj povas esti programvokebla en Node- aŭ Bun-skriptoj.

## Instali

Instalu la tutmondan komandlinian ilon (foje necesas unue instali [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uzi

Kreu kaj antaŭrigardu unu komponenton aŭ la tutan prezentan retejon:

```sh
# Generu komponenton, stilojn, terminojn kaj antaŭrigardan ŝablonon sub ui/Alert
webc new Alert

# Lanĉu la evoluigan servilon de la tuta komponenta kolektaj prezenta retejo
webc dev

# Lanĉu la debugan servilon por unu komponento, kun Lynx-bundla servo kaj labortabla kontejnero
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Traduku kaj konstruu la tutan retejon aŭ duflankan aplikaĵon:

```sh
# Kontrolu la sintakson de .nt kaj plenumu inkrementajn tradukojn per @i18n.site/sdk
webc tran

# Kompilu nur la duflankajn lingvopakaĵojn al dist/i18n
webc i18n --target all

# Kompilu lingvopakaĵojn kaj konstruu produktajn produktojn por Web kaj Lynx
webc build --target all

# Konstruu sendependan prezentan retejon (samtempe eksportante retajn komponentajn pakaĵojn sub /c/), kaj lanĉeblas ankaŭ loka antaŭrigarda servo
webc site --preview
```

## Komandliniaj parametroj

### `new <name>`

Generu skeleton de pure funkcienca komponento en la specifita komponenta dosierujo.

- `<name>`: deviga pozicia parametro, la nomo de la komponento
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`: fonta lingvokodo, defaŭlte `zh`

### `dev [comp]`

Lanĉu la evoluigan servilon por unu komponento aŭ la tuta prezentretaĵo.

- `[comp]`: opcia komponentnomo; se ĝi estas preterlasita, lanĉiĝas la prezentservilo por la tuta retejo
- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--port`: ret-debuga havennumero, defaŭlte `3000` (la Lynx-servo uzas `port + 1`)
- `--host`: aŭskulta hostadreso, defaŭlte `127.0.0.1`
- `--lynx`: samtempe lanĉu la Lynx-kompilejan evoluigan servilon kaj la aŭtomatan refreŝigan kanalon `/_webc_reload`, defaŭlte `false`
- `--desktop`: ebligu Lynx-debugadon kaj lanĉu la labortablan debugan hejstron `desktop/lynxtron`, defaŭlte `false`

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
- `--from`: fonto de la komponento; akcepteblas npm-pakaĵnomo, loka dosierujo aŭ fora HTTP-adreso, defaŭlte `@webc.site/ui`
- `-o, --out`: celdosierujo por skribo, defaŭlte `src/ui`
- `--lang`: specifu liston de lingvokodoj por elŝuto (la fonta lingvo ĉiam restas; se ĝi estas preterlasita, elŝutuĝas ĉiuj disponeblaj lingvoj)
- `--force`: se ekzistas lokaj mane modifitaj dosieroj, devige superverŝu ilin, defaŭlte `false`

### `site`

Konstruu publikigeblan statikan komponentan prezentan retejon, kiu sub ĉiu lingvo eliras JSON-liston de komponentoj kaj Markdown-dokumentojn, kaj montu sendependajn publikigajn pakaĵojn sub `/c/` (inkluzive de `/c/dl/`).

- `--ui-dir`: radika dosierujo de la komponenta biblioteko, defaŭlte `ui`
- `--site-dir`: dosierujo de la fontkodo de la prezentretaĵo, defaŭlte `site`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--out`: elira dosierujo, defaŭlte `dist/site`
- `--suffix`: sufikso de dosiernomoj por lingvopakaĵoj kun enhavaj hakoj, defaŭlte `.js`
- `--s3`: alŝutu produktajn lingvopakaĵojn al objekta konservilo per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), defaŭlte `false`
- `--tran`: antaŭ la konstruado plenumu inkrementajn tradukojn per `tran`, defaŭlte `false`
- `--preview`: post la konstruado lanĉu lokan HTTP-antaŭrigardan servilon (kun SPA-reveno), defaŭlte `false`
- `--port`: havennumero por la loka antaŭrigardo, defaŭlte `4173`
- `--host`: hostadreso por la loka antaŭrigardo, defaŭlte `127.0.0.1`

### `i18n`

Skenu ĉiujn komponentajn terminojn en la dosierujo kaj kompilu lingvopakaĵojn, moduligitaj laŭ komponentoj en evoluiga reĝimo aŭ resumitaj laŭ enhavaj hakoj en produktiga reĝimo.

- `--dir`: listo de skenindaj dosierujoj, defaŭlte `['ui']`
- `--from`: fonta lingvokodo por rezervvaloro, defaŭlte `zh`
- `--target`: kompila celo; akcepteblas `web`, `lynx` aŭ `all`, defaŭlte `web`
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

### `build`

Plenumu la kompiladon de produktaj lingvopakaĵoj, anstataŭigon de la abstrakta sintaktarbo `$i18n` kaj duflankan konstruadon per Rsbuild.

- `--entry`: vojo al la eniga dosiero; se ĝi estas preterlasita, aŭtomate serĉu la unuan `demo/_.js` aŭ `_.js` sub iu komponento
- `--dir`: listo de dosierujoj por skeni terminojn, defaŭlte `['ui']`
- `--from`: fonta lingvokodo, defaŭlte `zh`
- `--target`: konstrucelo; akcepteblas `web`, `lynx` aŭ `all`, defaŭlte `web`
- `--suffix`: sufikso de produktaj lingvopakaĵoj, defaŭlte `.js`
- `--out`: radika elira dosierujo, defaŭlte `dist`
- `--s3`: alŝutu lingvopakaĵojn al objekta konservilo kaj injektu la retajn URL-ojn en la enigan agordon, defaŭlte `false`
- `--tran`: antaŭ la konstruado aŭtomate plenumu `tran`, defaŭlte `false`
- `--desktop`: samtempe konstruu Lynx-produktojn kaj kopiu `main.lynx.bundle` al `desktop/lynxtron`, defaŭlte `false`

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
