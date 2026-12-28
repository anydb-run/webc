# Broses Ddatblygu Cydrannau

Cynllun cydrannau aildefnyddio pedair haen a chylch datblygu cau.

## 1. Haenu a Aildefnyddio Cod Cyhoeddus

- Haen cefndra y platfform [pkg/](../../pkg/): yn storio'r compilydd, cefndra rhedeg a choffer adeiladu; ni chaiff thema gweledol na logig busnes ei ysgrifennu yma
- Haen offer JS pur (`ui/<name>/`, enweiddio camel bach, fel [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): yn storio ymddygiadau a logig offer JS pur a ail-ddefnyddir ymhlith gydrannau; heb `_.styl` na `demo/`, gall gymryd rhan fel modul gradd gyntaf yn `webc add` a mewnforio ffeil sengl CDN; yn y safle arddangos, caiff ei dosbarthu i gategorïau fel «scriptiau pur» neu «ceisiadau a lwybro» yn ôl pwrpas
- Haen elfennau arddull sylfaenol (categori `style`, enwoliad CamelCase): megis [Lg](../../ui/Lg/) (tokenau dylunio a deunydd gwydr), [Bg](../../ui/Bg/) (cefndir canvas di-dor), [Btn](../../ui/Btn/) (system botymau unffurf), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); nid oes unrhyw allforiadau JS yn `_.js`, dim ond mewnforio effeithiau ochr ei hun `_.styl` a'r elfennau arddull sylfaenol
- Haen cydrannau rhyngweithio a chynnwys (dosbarth `ui`, enwi mewn camel mawr): yn aildefnyddio cydrannau arddull sylfaenol a modwlau offer JS pur, yn allforio rhyngwynebau gosod ffwnsiwn pur ac yn dychwelyd llwyth neu gasgliad rheoli (pan fo tŵbll llwytho lluosog, `unmount` yn y diwedd; 4 eitem neu fwy yn dychwelyd gwrthrych enwedig)
- Haen cynllunio safon arddangos [site/](../../site/): yn cadw gosodiad tudalen [site.nt](../../site/site.nt), ysgyn Pug a sgript mewnfor, gan symud rhyngweithio cyffredinol, darganfodion a phrintiwn i `ui/` neu `pkg/` i gyd
- Dyluniad arddangos cyffredin [ui/_demo/](../../ui/_demo/): mae'r cyfeiriadur â rhagflaenydd `_` yn cael ei ddefnyddio gan `demo/` cydrannau i ail-ddefnyddio ffwythiannau cynhyrchu data enghreifftiol a phatrymau dylunio cyffredin (fel `.DemoRow`, `.DemoCol`, `.DemoMsg`); mae'r broses cyfieithu a dosbarthu yn anwybyddu cyfeiriaduron â rhagflaenydd danlinell yn awtomatig

## 2. Sgyffâd a Chynllunio Dyfaddelion

- Cyn dechrau creu cydrannau newydd, gwirwch y cydrannau presennol yn [ui/](../../ui/) a [Mynegai Cydrannau](./README.md#内置组件), a phriodeiddio ailddefnyddio neu ehangu galluoedd sylfaenol gweithredol.
- Cofrestrwch enw yn [grŵp cydrannau](../../site/compGroup.js) yn gyntaf. Ar y cyrch gwreiddiol y stocle, gweithredwch `bun new motionCurve` i greu cydran sgorl pur mewn camelfod bach. Dim ond `_.js` a `i18n/zh/README.md` a gynhyrchir gan y sgaffold. Amnewidiwch y ffwythiant enghraifft a phrofwch mewnforio annibynnol a'i alw gan alwyr go iawn. Gellir cyfeirio at [ease](../../ui/ease/) a [textSegment](../../ui/textSegment/).
- Defnyddir camelfod mawr ar gyfer cydrannau gyda stiliau a dangosion; gweithredwch y gorchymyn canlynol i gynhyrchu cyrch cyflawn.

```sh
bun new Alert
```

- Cynghod y strwythur dyfaddelion:
  - `ui/<Comp>/_.js`: Porth mawr y cydran
  - `ui/<Comp>/_.styl`: Arddull y cydran
  - `ui/<Comp>/demo/`: Porth rhagolwg annibynol a chynllun arddangos `demo/i18n/zh/_.nt` (caiff `dl`/`pub` a `add` eu hanwybyddo yn awtomatig)
  - `ui/<Comp>/i18n/zh/_.nt`: Cefnodau Cyddeu y cydran (dim ond testun a ddefnyddir gan gorff y cydran)
  - `ui/<Comp>/i18n/zh/README.md`: Dogfen esboniad cyddeu y cydran
  - `ui/<Comp>/svg/`: Eiconau SVG ar gyfer defnydd y cydran (creu ar alw)

## 3. Sgrifennu Loeg y Cydran (`ui/<Comp>/_.js`)

- Cyn datblygu, darllenwch [Safonau Cod JS](../../skill/js.md) (fffwnsionau pur heb `class`, ffwnsionau saeth, cyfuno datganiadau `const`, newidynnau rhestr yn gorffen â `_li`, noderion yn Saesneg).
- Mae nodau, ymholiadau a glanhau i gyd yn cael eu mewnforio fel rhagfynegiadau sylfaenol o [dom](../../ui/dom/) (`../dom/_.js`):
  - Cymhlygion a theiliau: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Gweithrediadau a holiadau: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Digwyddiadau a dadgysylltu: `$on`, `$esc`, `$root`, `$un` (yn cyfuno sawl ffwythiant dadgysylltu ac yn sicrhau glanhau unedol), `$unPush` (yn casglu dim ond delwyr dadgysylltu dewisol o fath ffwythiant)
- Nid yw alw `document.createElement` yn uniongyrchol yn cael ei chaniatáu; wrth glanhau neu amnewid is-nodau rhestr dynn, defnyddiwch `$rm` neu `$clear`, peidiwch â dibynnu ar `.textContent = ''`, sicrhewch ymddygiad cyson rhwng porwr a amgylchedd profi di-ben.
- Ni chaniateir i gydran wneid cais busnes yn uniongyrchol. Rhoddir rhyngwynebau rhwymol yn ôl sefydlog i `init(load, submit)`, ac rhoddir ad-dalwyr ar gyfer yr un swyddogaeth dewisol yn ôl sefydlog mewn un alw i `setXxx(a, b, c)`, gan eu gofrestru a eu dadgofrestru fel grŵp. Mae arddangosion yn darparu data lleol, ac mae safleoedd cynhyrchiadol yn mewnosod ad-dalwyr cais eu hunain. Gweld enghraifft lawn yn [Llawlyfr Datblygu Cydrannau](../../skill/webc.md)。
- Cydrannau sy'n derbyn rhestrau neu labelau allanol: rhaid iddyn nhw gefnogi llwythydd `(lang) => ...` neu ddarparu manodiadau diweddaru ar y safle fel `init(title, item_li)`; rhaid diweddaru cyflwr annibynnol trwy `setActive`, er mwyn sicrhau bod newidiadau'n cydamseru heb adnewyddu pan fydd iaith yn cael ei newid, a bod cyflwr rhyngweithio'r defnyddiwr yn cael ei gadw (gweler [arferion aml-iaith a dogfennu](./i18n.md) am fanylion)
- Mae dibyniaethau rhwng cydrannau'n cael eu mewnforio drwy lwybrau cysylltedig yn uniongyrchol (e.e. `import '../Btn/_.js'` neu `import scrollHide from '../scrollHide/_.js'`); bydd [dl.js](../../pkg/cli/src/cmd/dl.js) a `webc add` yn dadansoddi dibyniaethau trawsforio yn awtomatig.

## 4. Sgrifennu Arddulliau a Eiconau (`ui/<Comp>/_.styl`)

- Dilynwch [Safonau Dylunio Arddull a Chydlyniant](./styl.md), ailddefnyddiwch tocynnau newidynnau `Lg` ac enwau dosbarth `Btn`/`Badge` yn gyntaf; mae `@import` rhwng cydrannau wedi'i amgáu.

## 5. Sgrifennu Arddangosion Annibynol a Dogfennau

- Gweler [Llawlyfyrdd Arddangos a Chwarae](./demo.md) ar gyfer safonau arddangos, a [Safonau Aml-iaith a Dogfennu](./i18n.md) ar gyfer cefnodau a safonau README.

## 6. Profion a Derbyn Gweledol

1. Ychwanegwch brofion uned ar gyfer porthynnau newydd yn [ui.component.test.js](../../test/ui.component.test.js); pan fydd ychwanegu neu ddileu ffeilioedd o'r rhestr `ui/` neu newid mewn dibyniaethau rhwng porthynnau, diweddannwch [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) ac [cli.test.js](../../test/cli.test.js) yn gyson.
2. Gweithredwch `bun test` i wirio ymddwyniad cydrannau, adeiladu dwy gam (`dl` -> `pub`), gosod dibynnau `add` a chreu adeilad y safle dangos.
3. Gweithredwch `bun dev <Comp>` ac `bun dev`, agorwch `http://127.0.0.1:3000` mewn porwr i wirio'r ddesg (`1280x800`) a'r ffon symudol (`390x844`).

## 7. Adolygu a Chymiad Amlieithog

- Cymharwch â [Safonau Cod JS](../../skill/js.md) a [Safonau Steil a Dylunio Di-gylchyn](./styl.md) i adolygu cod ailadroddus a gwraniadau enw clasu.
- Ar ôl cadarnhau bod y dogfennau a'r termau Tsieinëegol yn derfynol, gweithredwch `bun run tran` i gynhyrchu fersiynau ieithoedd eraill mewn cyd-ddechri.
