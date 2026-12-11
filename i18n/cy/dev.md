# Broses Ddatblygu Cydrannau

Cynllun cydrannau aildefnyddio pedair haen a chylch datblygu cau.

## 1. Haenu a Aildefnyddio Cod Cyhoeddus

- Haen darganfodion y platfform [pkg/](../../pkg/): lle mae darganfodion DOM, ymatebolrwydd, cyfieithydd a offer adeiladu yn cael eu cadw, heb themau gweledol na loeg busnes
- Haen offer JS pur (`ui/<name>/`, enwi mewn camel bach, e.e. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): lle mae ymddwyniad a loeg offer JS pur sy'n cael eu hailddefnyddio rhwng cydrannau; heb `_.styl` na `demo/`, gall gael ei ymdrin â hi fel modwl safonol mewn `webc add`, mewnforiad ffeil unigol CDN a dangosiad dosbarthiad "Offer JS Pur" ar y safon arddangos
- Haen elfennau arddull sylfaenol (categori `style`, enwoliad CamelCase): megis [Lg](../../ui/Lg/) (tokenau dylunio a deunydd gwydr), [Bg](../../ui/Bg/) (cefndir canvas di-dor), [Btn](../../ui/Btn/) (system botymau unffurf), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); nid oes unrhyw allforiadau JS yn `_.js`, dim ond mewnforio effeithiau ochr ei hun `_.styl` a'r elfennau arddull sylfaenol
- Haen cydrannau rhyngweithio a chynnwys (dosbarth `ui`, enwi mewn camel mawr): yn aildefnyddio cydrannau arddull sylfaenol a modwlau offer JS pur, yn allforio rhyngwynebau gosod ffwnsiwn pur ac yn dychwelyd llwyth neu gasgliad rheoli (pan fo tŵbll llwytho lluosog, `unmount` yn y diwedd; 4 eitem neu fwy yn dychwelyd gwrthrych enwedig)
- Haen cynllunio safon arddangos [site/](../../site/): yn cadw gosodiad tudalen [site.nt](../../site/site.nt), ysgyn Pug a sgript mewnfor, gan symud rhyngweithio cyffredinol, darganfodion a phrintiwn i `ui/` neu `pkg/` i gyd
- Arddull arddangos gyffredin [ui/_demo/](../../ui/_demo/): dyfaddeliad â'r blaenor `_` dim ond ar gyfer i `demo/` cydrannau aildefnyddio arddulliau paentio cyhoeddus (e.e. `.DemoRow`, `.DemoCol`, `.DemoMsg`); mae prosesau cyfieithu a gwasanaethu'n anwybyddo dyfaddelion â blaenor llinell danlinyn yn awtomatig

## 2. Sgyffâd a Chynllunio Dyfaddelion

- Cyn dechrau creu cydrannau newydd, gwirwch y cydrannau presennol yn [ui/](../../ui/) a [Mynegai Cydrannau](./README.md#内置组件), a phriodeiddio ailddefnyddio neu ehangu galluoedd sylfaenol gweithredol.
- Gweithredwch y gorchymyn i gynhyrchu ysgyn dyfaddelion, defnyddiwch enwau cydrannau mewn camel mawr (PascalCase):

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
  - Gweithrediadau a ymchwiliadau: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Digwyddiadau a dadlwytho: `$on`, `$esc`, `$root`, `$un` (casglu nifer o ffwnsionau dadlwytho a sicrhau glanhau idempol)
- Nid yw alw `document.createElement` yn uniongyrchol yn cael ei chaniatáu; wrth glanhau neu amnewid is-nodau rhestr dynn, defnyddiwch `$rm` neu `$clear`, peidiwch â dibynnu ar `.textContent = ''`, sicrhewch ymddygiad cyson rhwng porwr a amgylchedd profi di-ben.
- Gwyblyddwch rhyngwynebau data gan y cefndir; cael data a chadarnhau sefyllfa drwy ragorion; rhaid i gydrannau sy'n derbyn rhestrau neu labelau allanol gefnodi llwythwr `(lang) => ...` neu ddarparu llwytho diweddaru ar y safle fel `setList`/`setLabels`/`setTitle`, sicrhau bod newidiadau cyfychwynol pan fydd yn newid iaith heb ailwytho ac yn cadw cyflwr rhyngweithio'r defnyddiwr (gwelwch [Safonau Aml-iaith a Dogfennu](./i18n.md)).
- Mae dibyniaethau rhwng cydrannau'n cael eu mewnforio drwy lwybrau cysylltedig yn uniongyrchol (e.e. `import '../Btn/_.js'` neu `import scrollHide from '../scrollHide/_.js'`); bydd [dl.js](../../pkg/cli/src/cmd/dl.js) a `webc add` yn dadansoddi dibyniaethau trawsforio yn awtomatig.

## 4. Sgrifennu Arddulliau a Eiconau (`ui/<Comp>/_.styl`)

- Dilynwch [Safonau Dylunio Arddull a Chydlyniant](./styl.md), ailddefnyddiwch tocynnau newidynnau `Lg` ac enwau dosbarth `Btn`/`Badge` yn gyntaf; mae `@import` rhwng cydrannau wedi'i amgáu.

## 5. Sgrifennu Arddangosion Annibynol a Dogfennau

- Gweler [Llawlyfyrdd Arddangos a Chwarae](./demo.md) ar gyfer safonau arddangos, a [Safonau Aml-iaith a Dogfennu](./i18n.md) ar gyfer cefnodau a safonau README.

## 6. Profion a Derbyn Gweledol

1. Ychwanegwch brofion uned ar gyfer cydrannau newydd yn [ui.components.test.js](../../test/ui.components.test.js); wrth i gysylltiau dyfaddelion `ui/` gael eu hychwanegu neu eu dileu neu newid dibyniaethau rhwng cydrannau, diweddargwch [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) a [cli.test.js](../../test/cli.test.js) ar yr un pryd.
2. Gweithredwch `bun test` i wirio ymddwyniad cydrannau, adeiladu dwy gam (`dl` -> `pub`), gosod dibynnau `add` a chreu adeilad y safle dangos.
3. Gweithredwch `bun dev <Comp>` ac `bun dev`, agorwch `http://127.0.0.1:3000` mewn porwr i wirio'r ddesg (`1280x800`) a'r ffon symudol (`390x844`).

## 7. Adolygu a Chymiad Amlieithog

- Cymharwch â [Safonau Cod JS](../../skill/js.md) a [Safonau Steil a Dylunio Di-gylchyn](./styl.md) i adolygu cod ailadroddus a gwraniadau enw clasu.
- Ar ôl cadarnhau bod y dogfennau a'r termau Tsieinëegol yn derfynol, gweithredwch `bun run tran` i gynhyrchu fersiynau ieithoedd eraill mewn cyd-ddechri.
