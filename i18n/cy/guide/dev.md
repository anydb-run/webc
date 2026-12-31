# Proses datblygu cydrannau

Adeiladwaith cydrannau aildefnyddio pedair haen a chlôr datblygu.

## 1. Haenau ac aildefnyddio cod cyffredin

- Haen gwrthrychau sylfaenol y platfform [pkg/](../../../pkg/): yn storio cyfieithydd, gwrthrychau gweithredol a offer adeiladu; ni chaiff thema weledol na logig busnes ei ysgrifennu yma
- Haen offer JS pur (`ui/<name>/`, enwau camelCase, fel [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): yn storio ymddygiadau a logig offer JS pur a aildefnyddir ymhlith gydrannau; heb `_.styl` na `demo/`, a gellir ei ddefnyddio fel modiwil gradd gyntaf mewn `webc add`, mewnforiad un ffeil CDN, ac ar y safle arddangos caiff ei gatalogi yn ôl defnydd i gategorïau fel "Sgriptiau Pur" neu "Gofyniadau a Llywio"
- Haen gydrannau arddull sylfaenol (dosbarth `style`, enwau PascalCase): fel [Lg](../../../ui/Lg/) (tokenau dyluniad a deunydd gwydr), [Bg](../../../ui/Bg/) (cefndir di-dor canvas), [Btn](../../../ui/Btn/) (system botymau unffurf), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); nid oes gan `_.js` unrhyw allforion JS, dim ond mewnforiad effeithiau ochr ei `_.styl` ei hun a chydrannau arddull sylfaenol
- Haen gydrannau rhyngweithio a chynnwys (dosbarth `ui`, enwau PascalCase): yn aildefnyddio cydrannau arddull sylfaenol a modwlau offer JS pur, ac yn allforio rhyngwyneb gosod ffwythiant pur gan ddychwelyd llawr dadgysylltu neu gasgliad rheoli (os yw'n ffrwd o lawi, gosodir `unmount` yn olaf; 4 neu fwy o elwenni, dychwelir gwrthrych enwog)
- Haen cyd-ysodi'r safle arddangos [site/](../../../site/): yn cadw'r gosodiad tudalen [site.nt](../../../site/site.nt), y sbon Pug a'r sgriptiau mynediad; mae pob rhyngweithiad cyffredin, gwrthrych sylfaenol a threfniant yn cael eu symud i lawr i `ui/` neu `pkg/`
- Trefniant arddangos cyffredin [ui/_demo/](../../../ui/_demo/): defnyddir y rhagflaenydd `_` mewn cyfeiriadur i gynhyrchu ffwythiannau data enghreifftiol a arddulliau trefniant cyffredin a aildefnyddir gan `demo/` cydrannau (fel `.DemoRow`, `.DemoCol`, `.DemoMsg`); mae'r broses cyfieithu a dosbarthu yn anwybyddu cyfeiriaduron â rhagflaenydd tanlinell yn awtomatig

## 2. Sgaffold a chynllunio cyfeiriaduron

- Cyn creu cydran newydd, gweld cydrannau presennol [ui/](../../../ui/) a'r [Chwilio Cyflym Cydrannau](../../../skill/ls.md); rhagoriaethu aildefnyddio neu ehangu galluoedd sylfaenol sydd eisoes ar gael.
- Mae'r sgaffold yn diweddaru [Grwpiau Cydrannau](../../../site/compGroup.js) yn awtomatig. Defnyddir `cat_js` ar gyfer offer camelCase, a `cat_ui` ar gyfer cydrannau PascalCase; gellir hefyd ddefnyddio `--cat` i nodi grŵp presennol. Rhedeg `bun new motionCurve` yng nghanol y depo i greu cydran sgript pur camelCase. Dim ond `_.js` a `i18n/zh/README.md` y mae'r sgaffold yn eu cynhyrchu. Disodli'r ffwythiannau enghreifftiol, gwirio mewnforiad annibynnol a'r galwfa wirioneddol yn annibynnol. Gweler [ease](../../../ui/ease/) a [textSegment](../../../ui/textSegment/) fel cyfeiriad.
- Cydrannau sydd ag arddulliau ac arddangosiadau defnyddia enwau PascalCase; rhedeg y gorchymyn canlynol i gynhyrchu'r cyfeiriadur cyflawn.

```sh
bun new Alert
```

- Confensiwn strwythur cyfeiriadur:
  - `ui/<Comp>/_.js`: prif fynedfa'r cydran
  - `ui/<Comp>/_.styl`: arddulliau'r cydran
  - `ui/<Comp>/demo/`: mynediad rhagolwg annibynnol a mynegiadau arddangos `demo/i18n/zh/_.nt` (anwybyddir `dl`/`pub` a `add` yn awtomatig)
  - `ui/<Comp>/i18n/zh/_.nt`: mynegiadau Tsieineaidd y cydran (dim ond testun a ddefnyddir gan gorff y cydran ei hun)
  - `ui/<Comp>/i18n/zh/README.md`: dogfen ddisgrifiadol Tsieineaidd y cydran
  - `ui/<Comp>/svg/`: eiconau SVG sy'n cael eu defnyddio gan y cydran ei hun (creu os angen)

## 3. Ysgrifennu logig y cydran (`ui/<Comp>/_.js`)

- Cyn datblygu, darllenwch [Arferion Cod JS](../../../skill/js.md) (ffwythiannau pur heb `class`, ffwythiannau saeth, uno datganiadau `const`, newidyddion rhestr yn gorffen â `_li`, nodynion Saesneg).
- Mae nodau, chwiliadau a glanhau i gyd yn cael eu mewnforio'n unffurf o [dom](../../../ui/dom/) (`../dom/_.js`):
  - Cynhwysyddion a theglu: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Gweithrediadau a chwiliadau: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Digwyddiadau a dadgysylltu: `$on`, `$esc`, `$root`, `$un` (cydosod sawl ffwythiant dadgysylltu a sicrhau glanhau ymddebyddol), `$unPush` (casglu dim ond llawi dadgysylltu dewisol o fath ffwythiant)
- Rhagorir galw uniongyrchol `document.createElement`; wrth lanhau neu ddisodli nodau is-llist ddeinamig, defnyddiwch `$rm` neu `$clear`, peidiwch â dibynnu ar `.textContent = ''`, er mwyn sicrhau ymddygiad cyson ym mhob porwr ac amgylchedd profi pen-di-ben.
- Ni chaiff cydrannau wneud gofyniadau busnes yn uniongyrchol. Rhaid pasio'r rhyngwynebau angenrheidiol fel paramedrau safle i `init(load, submit)`; ar gyfer ffwythiannau adgofal yr un nodwedd dewisol, pasio'r set gyfan fel un i `setXxx(a, b, c)` yn ôl safle, cofrestru a dadgofrestru'r set gyfan. Mae arddangosion yn darparu data lleol, tra bod safleoedd gwirioneddol yn chwistrellu eu hymgofalynion gofyniad eu hunain. Gweler [Canllaw Datblygu Cydrannau](../../../skill/webc.md) ar gyfer enghraifft gyflawn.
- Cydran sy'n derbyn rhestr neu labelau allanol rhaid iddi gefnogi llwythydd `(lang) => ...` neu ddarparu gweithredwyr diweddaru ar-le fel `init(title, item_li)`; diweddarir cyflwr annibynnol trwy `setActive`, gan sicrhau bod newid iaith yn cyfateb heb adnewyddu ac yn cadw cyflwr rhyngweithio'r defnyddiwr (gweler [Arferion Ieithoedd Aml a Dogfennu](./i18n.md) am fanylion).
- Ar gyfer dibyniaethau rhyng-gydrannau, mewnforiwch yn uniongyrchol trwy lwybr cymharol (er enghraifft `import '../Btn/_.js'` neu `import scrollHide from '../scrollHide/_.js'`); bydd [dl.js](../../../pkg/cli/src/cmd/dl.js) a `webc add` yn dadansoddi dibyniaethau gwrthryol yn awtomatig.

## 4. Ysgrifennu arddulliau ac eiconau (`ui/<Comp>/_.styl`)

- Dilynwch [Arferion Arddull a Dylunio Di-dor](./styl.md), defnyddiwch yn bennaf toenynau newidynnol `Lg` a'r enwau dosbarth `Btn`/`Badge`, ac mae `@import` rhyng-gydrannau wedi'i wahardd.

## 5. Ysgrifennu arddangosiadau a dogfennau annibynnol

- Gweler [Canllaw Arddangos a Chwistnio](./demo.md) ar gyfer arferion arddangos, a [Arferion Ieithoedd Aml a Dogfennu](./i18n.md) ar gyfer arferion cofnodion a README.

## 6. Profi a derbyniad gweledol

1. Ychwanegwch brofion uned ar gyfer y cydran newydd yn [ui.component.test.js](../../../test/ui.component.test.js); pan fydd ychwanegu neu dynnu ffeiliau yn y cyfeiriadur `ui/` neu newid dibyniaethau rhyng-gydrannau, diweddern hefyd [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) a [cli.test.js](../../../test/cli.test.js).
2. Rhedeg `bun test` i wirio ymddygiad y cydran, y broses adeiladu dau gam (`dl` -> `pub`), gosod dibyniaethau `add` ac adeiladu'r safle arddangos.
3. Rhedeg `bun dev <Comp>` a `bun dev`, ac agor `http://127.0.0.1:3000` yn y porwr i wirio'r fersiwn bwrdd gwaith (`1280x800`) a'r fersiwn symudol (`390x844`).

## 7. Ailadolygu a chyfieithu i ieithoedd aml

- Cymharwch â [Arferion Cod JS](../../../skill/js.md) a [Arferion Arddull a Dylunio Di-dor](./styl.md) i ailadolygu cod dyblyg a gwrthdaro enwau dosbarth.
- Ar ôl cadarnhau bod y dogfennau a'r cofnodion Tsieineaidd wedi'u terfynu, rhedeg `bun run tran` i gynhyrchu fersiynau'r ieithoedd eraill yn gydamserol.
