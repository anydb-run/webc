# webc

System a chaddwyn offer adeiladu cydrannau ffwythiannol heb fframwedd ar gyfer y We a Lynx.

Mae pob cydran yn cadw ei chod ffynhonnell, steil, geiriau aml-iaith a phorth rhagolwg mewn cyfeiriadur annibynnol; mae'r cam adeiladu'n cefnogi allbynnu cynnyrch ESM brodorol heb unrhyw ddibyniaethau npm, y gellir eu lawrlwytho a'u haddasu'n uniongyrchol neu eu `import`io drwy URL ar-lein.

Ar sail [oxc-parser](https://www.npmjs.com/package/oxc-parser), mae galwadau `$i18n` yn cael eu hailysgrifennu yn ystod y cyfieithu i gyfeirio at bhecynnau iaith drwy mynegai safle, gan adnewyddu testun y rhyngwyneb ar y safle wrth newid iaith heb ail-lwytho'r dudalen.

Yn ystod datblygu, mae geiriau'n cael eu llwytho ar ofal fesul cydran gyda chefnogaeth diweddaru poeth; mae pecynnau rhyddhau annibynnol yn llwytho'r iaith gyfatebol ar ofal fesul cydran; wrth adeiladu'r wefan gyfan, maent yn cael eu cyfuno yn ôl iaith yn ffeiliau â hash cynnwys, gydag opsiwn o'u huchwytho i storio gwrthrychau neu'u hysgrifennu i gyfeiriadur lleol.

## Llawlyfr Datblygu

- [Gwaithbroses datblygu rhannau](./dev.md): architeg aildefnyddio pedwar haen, creu sgaffald, ysgrifennu logeg a gwaithbroses derbyn
- [Mynadegau styl a dyluniad heb olion](./styl.md): system sylfaenol `Lg`/`Bg`/`Btn`, osgoi gwrthdroi enwau dosbarth a rheol gwydr hylif
- [Llawlyfr ysgrifennu a dileu gwallau arddangosion](./demo.md): rhagolwg dim cefngael, adnewyddu poeth a rhestr derbyn porwr
- [Mynadegau cyfnod cyfieithu a ddogfennu](./i18n.md): fformat termau, macro `$i18n`, adnewyddu adnodd dinamig yn atgofwyn a chyfieithiadau
- [Llawlyfr dileu gwallau Lynn croes-bont](./lynx.md): mapio prymegau dwy-bont, trin cydweddolrwydd CSS awtomatig, ailwlio poeth SSE a rhagolwg desktop/cynfar

## Gosod

Gosod yr offer llinell-gorchymyn yn gymwrol (yn rhaid gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

Ar ddatblygu cod cronfa hon, ar ôl gosod dibyniadau, gellir gweithredu'n syth trwy sgyrtyddion:

```sh
bun i
bun dev
bun test
```

## Defnydd

Creu cydran, dechrau rhagolwg y safle arddangos, adeiladu pecyn cydran annibynnol mewn dau gam a'i lawrlwytho i brosiect defnyddiwr:

```sh
# Creu sgraffaith cydran newydd
webc new Alert

# Dechrau rhagolwg safle arddangos rhannau cyfan (mynd i http://127.0.0.1:3000 yn y porwr)
webc dev

# Dechrau dileu gwallau rhann unigol wedi'i arannu (mynd i http://127.0.0.1:3000 yn y porwr)
webc dev Copy

# Dechrau llif adeiladu a dileu gwallau amser-real Web + Lynn dwy-bont
webc dev Copy --lynx

# Cod ffenestr Lynntron desktop ar yr un pryd a chynnal ailwlio poeth
webc dev Copy --desktop

# Adeiladu ac rhagolwg safle arddangos statig annibynol lleol
webc site --preview

# Cam 1: Adeiladu cydran darllenadwy, heb unrhyw ddibyniaethau npm, y gellir ei lawrlwytho i dist/dl
webc dl

# Cam 2: Adeiladu pecyn dwy haen o dist/dl ar gyfer cyfeirio drwy URL ar-lein a rhyddhau ar npm i dist/pub
webc pub

# Lawrlwytho cydran a'i ddibyniaethau heb unrhyw npm o CDN neu gyfeiriadur lleol i src/ui (heb newid package.json)
webc add Copy Toast -o src/ui

# Adeiladu adnoddau cynhyrchu'r wefan gyfan a phecynnau iaith â hash cynnwys
webc build --target all
```

Gellir hefyd fewnfudo cynnyrch adeiladu cam dau drwy URL ar-lein yn uniongyrchol yn y porwr neu'r cod blaen:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Rhagolwg a dileu gwallau Lynn

Ar ôl gweithred `webc dev <enwRhann> --lynx`, bydd y terfynell yn dechrau gwasanaeth datblygu Web a gwasanaeth bundle Lynn ar yr un pryd:

- `http://127.0.0.1:3000` yw'r dudalen rhagolwg Web y rhan hon; gellir ei agor yn uniongyrch yn y porwr i gyfrannu styliau a rhyngweithio.
- `http://127.0.0.1:3001/main.lynx.bundle` yw'r cynnyrch deuaidd ar gyfer peiriant darlenu gin Lynn; bydd porwr safonol yn lawrlwytho'r ffeil yn uniongyrch, rhaid i gylchderbyniwr Lynn ei lwytho ar gyfer rhagolwg:
  - Lynntron desktop (yn cefnogael adnewyddu awtomatig drwy sianel SSE `/_webc_reload`, gwelwch fynediad y gwesteiwr yn [main.js](../../desktop/lynxtron/main.js)):
    - Ar y defnydd cyntaf, gosodwch ddibyniadau'r gwesteiwr desktop yn gyntaf: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Yna gweithredwch `webc dev Copy --desktop` yn uniongyrch (neu `bun dev Copy --desktop` yn y cronfa) i god y ffenestr desktop yn awtomatig
    - Os yw gwasanaeth `--lynx` yn gweithredol, gellir hefyd ei ddechrau yn llaw a chysylltu: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Llynx Explorer ffôn neu emwlediwr: agorwch gyfeiriad rhwydwaith lleol `http://<IPRhwydwaithLleol>:3001/main.lynx.bundle` a argraffir gan y terfynell (ni ellir defnyddio `127.0.0.1` ar gynfar), neu creu cod QR o'r cyfeiriad rhwydwaith lleol ar gyfer rhagolwg.
- Ar adeiladu at darged `lynx`, bydd y cadwyn offer yn llwytho addasuwr yn ddinamig yn ôl targed, yn ehangu'r byrriad `inset` i leoliad pedair ochr ac yn dileu atributau `-webkit-*` nad yw Lynn yn eu cefnogael, atributau cynyddu graddamyn Web a dewrhyddwyr `:focus-within` / `::-webkit-*`, gan gynhyrchu pecyn di-rybudd; gwelwch fanylion yn [Llawlyfr dileu gwallau Lynn croes-bont](./lynx.md).

## Strwythur y pecyn

- [@webc.site/cli](../../pkg/cli/): offeryn llinell gorchymyn, yn integreiddio sgaffald, dileu gwallau, cyfieithu, adeiladu dwy gam, dim lawrlwytho npm a llif paceto safle cyfan
- [@webc.site/compile](../../pkg/compile/): cyfieithydd coeden syniad astrafol `$i18n`, canlynydd dibyniadau mewnbwn a gwirio adeiladu pecynnau iaith `.nt`
- [@webc.site/i18n](../../pkg/i18n/): rheoli safon aml-iaith, bws croes-ensylt glwb, llyfrydd croes-dabl a llwythwyr weithrediad dwy-bont
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) sy'n unffurfio gosodiadau adeiladu Web a [Lynn](https://lynxjs.org/), llwytho addasuwr yn ddinamig yn ôl targed, prosesydd cydweddolrwydd CSS Lynn ac myd-dangos
- [@webc.site/web](../../pkg/web/): prymegau nod porwr wedi'u hadeiladu ar `classList`, `<button>` gin, `AbortController` a gwylio passif; clipbwr a sgorfa rhithiol
- [@webc.site/lynx](../../pkg/lynx/): prymegau nod alinio dwy-bont wedi'u hadeiladu ar Elfennyn PAPI Lynn (gynnwys mapio dosbarth safon dwy-bont) a phont dwy linell weithrediad cefndirol

## Cyfeiriadur cydrannau

- `ui/<enwModwl>/`: pob modwl cyntaf-ddosbarth y gellir eu cyfeirio a'u lawrlwytho'n annibynnol wedi'u trefnu'n gyfartal yn [ui/](../../ui/):
  - Offerynnau pur JS (enwau camels fach, megis [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): yn unig `_.js` a `i18n/<iaith>/README.md`, dim `_.styl` na `demo/`; gellir gweld ffordd gosod a dogfennau yn uniongyrch yn y safle arddangos
  - Styliau sylfaenol (`Lg`, `Bg`, `Btn`): mae `_.js` yn importio ond ei `_.styl` ei hun a styliau sylfaenol dibynnol; heb ddiraddoldeb ar `@webc.site/web`
  - Rhannion rhyngweithio a threfn (enwau camels fawr): yn cynnwys `_.js`, `_.styl`, `i18n/<iaith>/README.md` a `demo/`; allforio rhyngwyneb atgofwyn gwreidd `(dom, ...args) => unmount`
  - `i18n/<iaith>/_.nt`: geiriau allwedd-gwerth fflat mewn haen unigol, sy'n cefnogi rhyngosod templedau [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: fynediad rhagolwg annibynol; yn cael ei anwybyddu'n awtomatig ar adeiladu pecynnau lawrlwytho annibynol; dim arddangosion ar gyfer modwlau pur JS
- `site/`: haen gympasu safle arddangos rhannion, gwelwch [site/](../../site/); yn dal ond rhwydwaith, tynnu data `/ls` a `/doc` a chysgod tudalen; pob rhyngweithio a safon gyffredin wedi'u hailddefnyddio o `ui/`

## Cydrannau mewnol

### Styliau Sylfaenol

- [Bg](../../ui/Bg/): cefndir gweadog sielpog golau meddal heb olion
- [Btn](../../ui/Btn/): system botymau cyson gwydr hylif
- [Lg](../../ui/Lg/): deunydd sylfaenol gwydr hylif a thegluniau dyluniad

### Rhannion Rhyngweithio

- [Back](../../ui/Back/): botyn dychwelyd crwn gwydr cwmwl
- [Box](../../ui/Box/): blwch pop-modal (yn cefnogael trywchyn, botyn cau a chau Esc)
- [Card](../../ui/Card/): cerdd a rhestr gwydr mat heb olion
- [Copy](../../ui/Copy/): rhann botyn eicon copïo un-clwc (gyda phwysau gwrach a ailosod awtomatig)
- [I18n](../../ui/I18n/): botyn newid aml-iaith a phoblog dewis sgorfa rhithiol
- [Nav](../../ui/Nav/): bar llwywriaeth drylwyr arwain uwch
- [Pop](../../ui/Pop/): rhann poen gwydr hollbwys gwrach arwain
- [Scroll](../../ui/Scroll/): cylchderbyniwr sgorfa rhithiol gollwng dwy-bont
- [Search](../../ui/Search/): rhann chwilio panell orchymyn glwb (yn cefnogael newid iaith heb adnewyddu)
- [Select](../../ui/Select/): dewrydd disgyrchol gwydr hylif (yn cefnogael adnewyddu opsiynau dinamig)
- [Tab](../../ui/Tab/): rhann newid tudalen tab (yn cefnogael corneli concaweidd heb olion a phersystiad)
- [Toast](../../ui/Toast/): bar negeseuon hollbwys amlinell (yn cefnogael cyflwr arferol a gwall)

### Trefn Cynnwys

- [Code](../../ui/Code/): cylchderbyniwr arddangos cod golau a chopi un-clwc
- [H1](../../ui/H1/): pen teitl graddiant metel canoliadol
- [Md](../../ui/Md/): rhann darlenu Markdown diogel hollbwys
- [O](../../ui/O/): is-deitl rhanell crwn glas

### Offerynnau Pur JS

- [key](../../ui/key/): pennu cyflwr mewnbwn bysellfwrdd a chynhwyso di-rymder
- [outTap](../../ui/outTap/): gwylio tap tu allan i elfen
- [route](../../ui/route/): rhwydwaith tudalen sengl API Hanes hollbwys
- [rx](../../ui/rx/): cylchderbyniwr gwerthoedd atgofwyn mwyaf yn lleihau a'n tanysgrifio deriveidd
- [scrollHide](../../ui/scrollHide/): cuddio wrth sgorfa i lawr a dangos wrth sgorfa i fyny
- [store](../../ui/store/): darllen a sgrifennu gwerthoedd allweddol lleol persystig

## Prawf a Chwirio

Gweithredwch `bun test` yn cartref y cronfa i gael y set gylch prawf gyfan, yn cwmpasu:

- Ailysgrifennu cyfnod cyfieithu `$i18n`, canlynu dibyniadau a chwirio `.nt`
- Gweithrediad rhannion di-brif Web a Lynn dwy-bont (gynnwys newid iaith croes-linell a phersystiad dosbarth safon)
- Cylchderbyniwr pacetio Lynn `main.lynx.bundle` di-rybudd ar gyfer pob rhann `ui/`
- Adeiladu gwared dwy gam (`dl` -> `pub` -> `add`), llif CLI ac adeiladu safle arddangos statig annibynol

## Cyfluniad cyfieithu

Wrth weithredu `webc tran` neu drosglwyddo `--tran` i'r gorchymyn adeiladu, defnyddir [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) i gyfieithu geiriau `.nt` a dogfennau.

Enghraifft cartref cronfa [i18n.nt](../../i18n.nt):

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: nod mas ar gyfer cyfeiriaduron i'w sganio am gyfieithu
- `from`: cod iaith ffynhonnell
- `to`: rhestr o godau ieithoedd targed; os caiff ei hepgor, cyfieithir i bob iaith targed a fewnosod yn yr offer

Ar gyfer esboniad rhyngwyneb pob pecyn ailiadol a rhestr baramadau llinell gorchymyn llawn, gwelwch [Dogfennau CLI](../../pkg/cli/i18n/zh/README.md).
