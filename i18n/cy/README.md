# webc

System gydrannau gwe ffwythiantol iselfodlon, heb ffwrddwrlun, a chadwyn offer adeiladu.

Mae pob cydran yn cael ei gorffennu mewn directori annibynnol sy'n cynnwys cod ffynhonnell, arddullion, geiriad llie iaith a chynnwys rhagolwg; mae'r cam adeiladu'n cefnoga allforio cynnyrch ESM tarddiadol gyda dim dibyniaethau npm, sy'n gallu eu lawrlwytho a'u newid yn uniongyrchol neu eu mewnforio drwy URL ar-lein trwy `import`.

Wedi'i seilio ar [oxc-parser](https://www.npmjs.com/package/oxc-parser), yn ailysgrifennu galwyddiadau `$i18n` i fynediad at daflun iaith ar esamle safleol ar y cyfnod cyfreithiol, gan ddiweddaru testun y rhyngwyneb ar y safle wrth newid iaith heb orlwytho'r tudalen.

Yn ystod datblygu, mae eitemau'n cael eu llodi ar galw yn ôl cydran gyda chynaliad diweddaru cynhes; mae pecynnau cyhoeddi annibynnol a dangosion cydrannau'n llodi taflenni iaith ar gau'n annibynnol; mae prif gop y safle'n cael ei gyfuno yn ôl iaith mewn ffeiliau hash cynnwys, yn ddewisiadol i'w uwchlawer i storio gwrthrych neu i'w ysgrifennu i directori lleol.

## Cyfarwyddyd Datblygu

- [Proses ddatblygu cydrannau](./dev.md): cynllun arbed pedr haen, creu sgafell, ysgrifennu llun ac amcangofnodi
- [Arddull a chynllun dylunio heb ffin](./styl.md): system sylfaenol `Lg`/`Bg`/`Btn`, atal gwrthdrawiadau enw clasur a chynllun gwydr hylifol
- [Cyfarwyddyd ysgrifennu a thrilio dangos](./demo.md): rhagolwg heb olwedd, llie iaith ar galw, diweddaru cynhes a rhestr derfynol porwr
- [Cynllun llie iaith a ddogfennydd ar y cyfnod cyfreithiol](./i18n.md): ffurfweddu eitemau, macro `$i18n`, diweddaru adweithiol ffynhonnell data dynol a chyfieithu

## Gosod

Gosod offer y llinell amorderyn yn gyffredinol (rhaid gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

Wrth ddatblygu ar sail cod ffynhonnell y stoc hwn, ar ôl gosod y dibyniaethau, gellir rheddi drwy sgript yn gyflym:

```sh
bun i
bun dev
bun test
```

## Defnydd

Creu cydran, dechrau rhagolwg safle dangos, adeiladu pecyn cydran annibynnol mewn dau gam a'i lawrlwytho i brosiect defnydd:

```sh
# Creu sgafell cydran newydd
webc new Alert

# Dechrau rhagolwg safle dangos cydrannau (mewngofnod poriwr i http://127.0.0.1:3000)
webc dev

# Dechrau trilio cydran sengl yn weddol (mewngofnod poriwr i http://127.0.0.1:3000)
webc dev Copy

# Adeiladu a rhagolwg safle statig annibynnol lleol (HTML + Inysion + taflenni iaith dangos ar gau)
webc site --preview

# Cam cyntaf: adeiladu cydrannau llawn gweledol, dim dibyniaethau npm, yn cael eu lawrlwytho i dist/dl
webc dl

# Cam ail: adeiladu pecyn dwy haen o gyfeirio URL ar-lein a chyhoeddi npm o dist/dl i dist/pub
webc pub

# Lawrlwytho cydrannau a'u dibyniaethau heb npm o CDN neu directori lleol i src/ui (dim newid package.json)
webc add Copy Toast -o src/ui
```

Gellir hefyd mewnforio cynnyrch adeiladu cam dau yn uniongyrchol drwy URL ar-lein yn y porwr neu mewn cod blaen (mae cydrannau arddull pur yn cael eu mewnforio er mwyn effaith ochr yn unig):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Strwythur pecynnau

- [@webc.site/cli](../../pkg/cli/): offer llinell amorderyn, yn integredd sgafell, trilio, cyfieithu, adeiladu dwy gam, lawrlwytho heb npm a phroses pecynnau safle statig
- [@webc.site/compile](../../pkg/compile/): cyfreithiwr pren gwyddor absolt `$i18n`, gweinydd dibyniaethau mewnforio a gwirhyddydd adeiladu taflenni iaith `.nt`
- [@webc.site/i18n](../../pkg/i18n/): rheolydd statud llie iaith, bws croestros cyfeiriad cyffredinol, llyfiant croestab ac argaeleddi runtime ar gau
- [@webc.site/rsbuild](../../pkg/rsbuild/): plwgyn [Rsbuild](https://rsbuild.dev/) sy'n integredd gwerthuso Stylus, cynhyrchydd arwynebol cyffredinol a throsi cyfreithio `$i18n`
- [@webc.site/site](../../pkg/site/): injen safle statig a channwys dangos wedi'i seilio ar Pug a Markdown heb regex (gan gynnwys map safle, RSS, RealFavicon a llinell amser hanes)

## Directori cydrannau

- `ui/<enw modwl>/`: pob modwl iawn a all gael eu cyfeirio a'u lawrlwytho yn annibynnol wedi'u platwio'n gyfngar yn [ui/](../../ui/) isod:
  - Offer JS pur (enwau camelCase, fel [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ac ati): yn ddiofyn, dim ond `_.js` a `i18n/<iaith>/README.md` sydd ynddynt (gall modiwlau sy'n angen profiad rhyngweithiol, fel `dom`, hefyd gynnwys `demo/`), heb `_.styl`
  - Cydrannau arddull sylfaenol (dosbarth `style`, enwau PascalCase): dim ond `_.styl` a phwynt mewn `_.js` effaith ochr heb unrhyw allforiad JS (mae'n mewnforio ei arddull ei hun a'r arddulliau sylfaenol dibynnol), a'u cyfeirio'n uniongyrchol trwy `import 'https://.../Load.js'`
  - Cydrannau rhyngweithiol a threfn (dosbarth `ui`, enwau PascalCase): yn cynnwys `_.js`, `_.styl`, `i18n/<iaith>/README.md` a `demo/`, ac yn allforio rhyngwyneb ffwythiannau pur i'w hongian
  - `i18n/<iaith>/_.nt`: eitemau allwedd-gwerth haen sengl wedi'u platwio, yn cefnoga gosod templau [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: cynnwys rhagolwg annibynnol a geiriad `demo/i18n/<iaith>/_.nt` ar gyfer dangosi, wedi'u hanfodoli'n awtomatig wrth adeiladu pecynnau cydran `dl`/`pub` a thaflenni iaith prif safle, heb eu hanfodoli i'r dudalen brif
- `site/`: haen gyfuno safle dangos cydrannau, gwelwch [site/](../../site/), wedi'i seilio ar [site.nt](../../site/site.nt) a themplau Pug i gyfuno esgedyn safle llawn ac ynysydd rhyngweithiol

## Cydrannau mewnol

### Arddulliau sylfaenol

- [Badge](../../ui/Badge/): arwydd enw gwydr hylifol
- [Bg](../../ui/Bg/): cefndir llwyfan glawddynog heb ffin
- [Btn](../../ui/Btn/): system botymau gwydr hylifol gyfunol
- [DocGrid](../../ui/DocGrid/)：arddulliau grid dogfennau dau golofn a thri cholofn
- [Lg](../../ui/Lg/): deunydd sylfaenol gwydr hylifol a thocalau dylunio
- [Load](../../ui/Load/): animeiddiad llwytho cylchol CSS pur a chynhwysydd cadw lle

### Cydrannau rhyngweithiol

- [Back](../../ui/Back/): botwm dychwelyd cronog glawddynog
- [Box](../../ui/Box/): blwch pop modail (cefngodi masged, botwm cau a chau Esc)
- [Captcha](../../ui/Captcha/): cod dilysu gweledol rhyngweithiol binodeg heb ddibyniaeth a llwyfan pop
- [Card](../../ui/Card/): cerdyn a rhestr gwydr glawddynog heb ffin
- [CmdTab](../../ui/CmdTab/)：cynhwysydd newid tabiau'r llinell gynnwys a ffynhonnellau gosod
- [Copy](../../ui/Copy/)：cydran botwm eicon copïo un-clic (gyda chymorth bwbel a hailosod awtomatig)
- [I18n](../../ui/I18n/)：botwm newid amlieithog a phob-fenestr dewis sgroliad rhithwir
- [Input](../../ui/Input/)：blwch mewnbwn gwydr hylifol â label arnofiol (yn cefnogi RTL a chyflwr gwall)
- [Menu](../../ui/Menu/)：menù llywio bar ochr gwydr wlyb
- [Nav](../../ui/Nav/)：bar llywio tryloyw yn arnofio yn ymddeol i'r brig
- [NavMenu](../../ui/NavMenu/)：bar llywio brig ymatebol a menù trowst dychymynol
- [Pop](../../ui/Pop/)：cydran gymorth bwbel arnofiol ysgafn mewn arddull wydr
- [Scroll](../../ui/Scroll/)：cynhwysydd bar sgrolio uwchben rhithwir ysgafn
- [Search](../../ui/Search/)：cydran chwilio palat gorchymyn cyffredinol (yn cefnogi diweddaru heb adnewyddu wrth newid iaith)
- [Select](../../ui/Select/)：dewisydd islaw gwydr hylifol (yn cefnogi diweddaru opsiynau'n ddeinamig)
- [Side](../../ui/Side/)：panel trowst gwydr wlyb sy'n slio allan o'r chwith neu'r dde
- [Tab](../../ui/Tab/)：cydran newid tabiau (yn cefnogi corneli concaf di-dor, diweddaru tabiau a pharhad)
- [Timeline](../../ui/Timeline/)：bar ochr amserlen blog wedi'i grwpio yn ôl blwyddyn a throwst dychymynol
- [Toast](../../ui/Toast/)：bar neges ysgafn wedi'i stacio (yn cefnogi cyflwr arferol a chyflwr gwall)
- [Toc](../../ui/Toc/)：panel cyfandrefn arnofiol sy'n dilyn sgrolio'r gorff ac yn amlygu'n ddinamig

### Trefnu cynnwys

- [Code](../../ui/Code/)：cynhwysydd arddangos cod golau a chopïo un-clic
- [H1](../../ui/H1/)：pennawd canolog â graddiant metel
- [Md](../../ui/Md/)：cydran ysgafn ddiogel ar gyfer ymdrin â Markdown (gyda photwm copïo ar gyfer blociau cod wedi'u hydradio)
- [O](../../ui/O/)：pennawd is-ran cylch glas

### Offer JS pur

- [key](../../ui/key/)：canfod cyflwr mewnbwn bysellfwrdd a thrigio hygyrchedd
- [lazyMount](../../ui/lazyMount/)：gosod ar dderfyn gweld ar gyfer arddangosiadau neu fodiwlau sy'n defnyddio llawer o adnoddau
- [link](../../ui/link/)：atal dolenni o'r un parth a marcio dolenni allanol â `_blank`
- [markdown](../../ui/markdown/)：dadansoddwr Markdown heb reolau mympwyol a hydewyddwr diogel
- [math](../../ui/math/)：cyfieithydd TeX i MathML heb reolau mympwyol a lwythir ar alw
- [outTap](../../ui/outTap/)：gwrando ar gliciau y tu allan i elfen
- [pjax](../../ui/pjax/)：newidydd llyfn rhan brif dudalen heb adnewyddu'r dudalen gyfan
- [rx](../../ui/rx/)：cynhwysydd gwerth ymatebol syml iawn a hanysgrifiadau deilliadol
- [scrollHide](../../ui/scrollHide/)：cuddio wrth sgrolio i lawr a dangos wrth sgrolio i fyny
- [scrollSpy](../../ui/scrollSpy/)：monitro sgrolio safle pennawdau dogfen
- [store](../../ui/store/)：darllen a sgrifennu allweddi-gwerthoedd yn barhaus yn lleol

## Profi a gwirio

Gellir rhedeg y set lawn o brofion trwy rhedeg `bun test` o gofod gwreiddiol y gorsaf, gan gynnwys:

- Ailysgrifennu `$i18n` ar adeg cyfieithu, sganio dibyniaethau, ymwahanu terfynau geiriau `demo/` a gwirio `.nt`
- Amser rhedeg cydrannau pen-did, dadansoddwyr Markdown/MathML heb reolau mympwyol a newid amlieithog mewn amser real
- Adeiladu dosbarthu dwy gam (`dl` -> `pub` -> `add`), llwybr CLI a chreu safle arddangos sefydlog annibynnol

## Gosodiadau cyfieithu

Pan fyddwch yn rhedeg `webc tran` neu'n pasio `--tran` i'r gorchymyn adeiladu, defnyddiwch [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) i gyfieithu geiriau `.nt` a dogfennau.

Enghraifft [i18n.nt](../../i18n.nt) yn cofod gwreiddiol y gorsaf:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: nod mas ar gyfer cyfeiriaduron i'w sganio ar gyfer cyfieithu
- `from`: cod yr iaith ffynhonnell
- `to`: rhestr codau ieithoedd targed; os caiff ei hepgor, cyfieithir i bob iaith targed a ymddengys yn yr offer

Gweler [dogfennau CLI](../../pkg/cli/i18n/zh/README.md) am ddisgrifiadau rhyngwyneb pob is-bac a rhestr lawn o baramedrau'r llinell gynnwys.
