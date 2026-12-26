# Osagai garapen prozesua

Lau mailako osagai berriz erabiltzeko arkitektura eta garapen ziklo itxia.

## 1. Mailaketa eta kode partekatuaren berriz erabiltzea

- Plataformaren primitiboen geruza [pkg/](../../pkg/): konpiladoreen, denbora-exekuzioko primitiboetako eta eraikuntza-tresnen biltegia; ez dira gai bisualak edo negozio-logikarik idazten
- JS hutseko tresnen geruza（`ui/<name>/`，camelCase izendapenarekin, adib. [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）: osagaien artean berrerabil daitezkeen JS hutseko portaera eta tresna-logikak gordetzen ditu; ez du `_.styl` ezta `demo/` barne; lehenengo mailako modulu gisa parte har dezake `webc add` komandoan eta CDN fitxategi-bakarreko inportazioetan; erakusteta-webgunean, erabilera arabera, «eskriptu hutsak» edo «eskaerak eta bideratzaileak» kategorialetan sailkatzen da
- Estilo oinarrizko osagaien geruza (`style` klasea, CamelCase izendapena): adibidez, [Lg](../../ui/Lg/) (diseinu-tokenak eta beira-materiala), [Bg](../../ui/Bg/) (kanbasa-ondo etengabea), [Btn](../../ui/Btn/) (botoi-sistema bateratua), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js`-k ez du JS esportaziorik, eta bere `_.styl`-aren eta estilo oinarrizko osagaien ondorio alderanzko inportazioak baino ez ditu egiten
- Interakzio eta eduki osagai maila (`ui` mota, kamela handi izendapena): oinarrizko estilo osagaiak eta JS huts tresna moduluzak berriz erabiltzen ditu, funtzio hutsen muntatze interfazea esportatzen du eta deskargatzeko eskuarria edo kontrol multzoa itzultzen du (eskuarri anitzeko tupla batean `unmount` azken lekuan jartzen da, 4 elementu edo gehiagotan izendun objektu bat itzultzen da)
- Erakustaldien webgune muntaketa maila [site/](../../site/): orrialde konfigurazioa [site.nt](../../site/site.nt), Pug eskuila eta sarrera scriptak gordetzen ditu; interakzio unibertsalak, oinarrikoak eta diseinua guztiz `ui/` edo `pkg/` ra behera mugitzen dira
- Erakustaldietarako diseinu partekatua [ui/_demo/](../../ui/_demo/): `_` prefikoa duten direktorioak osagaien `demo/` azpidirektorioetan berrerabiltzeko erabiltzen dira adibidezko datuak sortzeko funtzioak eta diseinu-estilo partekatuak (adib. `.DemoRow`、`.DemoCol`、`.DemoMsg`) eskaintzeko; konpilazio- eta banaketa-prozesuek azpimarrarekin hasten diren direktorioak automatikoki baztertzen dituzte

## 2. Eskuipila eta direktorioen planifikazioa

- Berriak sortu aurretik, [ui/](../../ui/) atzean dagoen osagaiak eta [Osagaien indeitza](./README.md#内置组件) begiratu; berriz erabili daitekeen gaitasun oinarritzak berriz erabiltzea edo zabaltzea da lehentasuna.
- Lehen [osagai-taldean](../../site/compGroup.js) izena erregistratu. Bilgintzaren erro-azalean `bun new motionCurve` exekutatu, txiki-kamelazko eskriptu-puru osagai bat sortzeko. Eskafoldeak `_.js` eta `i18n/zh/README.md` bakarrik sortzen ditu. Ordezkatu funtzio adibidea, eta egiaztatu inportatze independentea eta benetako deitzailea berez. [ease](../../ui/ease/) eta [textSegment](../../ui/textSegment/) erreferentzia gisa erabil ditzakezu.
- Estilu eta demoak dituzten osagaiak handi-kamelazko izena dute; exekutatu honako agindua direktorio osoa sortzeko.

```sh
bun new Alert
```

- Direktorio egitura konbentzioa:
  - `ui/<Comp>/_.js`: osagaiaren sarrera nagusia
  - `ui/<Comp>/_.styl`: osagaiaren estiloa
  - `ui/<Comp>/demo/`: aurreikusketa independentea sarrera eta `demo/i18n/zh/_.nt` demo hitzak (`dl`/`pub` eta `add` automatikoki ezabatzen dira)
  - `ui/<Comp>/i18n/zh/_.nt`: osagaiaren txinesezko hitzak (osagaiaren barnean erabiltzen diren testuak soilik)
  - `ui/<Comp>/i18n/zh/README.md`: osagaiaren txinesezko azalpen dokumentua
  - `ui/<Comp>/svg/`: osagaiak bere SVG ikonoak (beharrean sortu)

## 3. Osagaiaren logika idaztea (`ui/<Comp>/_.js`)

- Garapena hasi aurretik [JS kode arauak](../../skill/js.md) irakurri (funtzio hutsak `class` gabe, arrow funtzioak, `const` adierazpenak bat egitea, zerrenda aldagaiak `_li`-z bukatzen, ingelesezko oharrak).
- Nodoak, bilaketak eta garbiketa bateratuak [dom](../../ui/dom/)-tik (`../dom/_.js`) inportatzen dira primitibo gisa:
  - Ontziak eta etiketak: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Eraketa eta kontsultak: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Gertaerak eta deseragiketa: `$on`, `$esc`, `$root`, `$un` (hainbat deseragiketa-funtzio bildu eta garbiketa idempotentea bermatzen du), `$unPush` (funtzio motako aukerako deseragiketa-heldulekuak soilik biltzen ditu)
- `document.createElement` deitua debekatuta; zerrenda dinamikoen azpitarteko garbiketa edo ordezketarako `$rm` edo `$clear` erabili, ez `.textContent = ''`-n oinarritu, nabigatzailearen eta testa ingurune burutuen portaera berdina bermatzeko.
- Osagaiak ezin ditu negozio-eskaerak zuzenean bidali. Beharrezko interfazeak kokapenaren arabera eman behar zaizkio `init(load, submit)` funtzioari; aukerako funtzionalitate baten callback-ak, berriz, kokapenaren arabera behin bakarrik eman behar zaizkio `setXxx(a, b, c)` funtzioari, erregistro- eta baliogabetze-talde osoa osatzeko. Demoak datu lokala eskaintzen du; produkzio-ingurunean, berriz, eskaeraren callback-a propio injektatu behar da. Adibide osoa [Osagaien garapeneko gida](../../skill/webc.md) dokumentuan ikus daiteke.
- Kanpoko zerrendak edo etiketak onartzen dituzten osagaiek `(lang) => ...` kargatzailea onartu behar dute edo `init(title, item_li)` bezalako tokian-bertan eguneratzeko tratatzaileak eskaini; egoera independentea `setActive` bidez eguneratzen da, hizkuntza aldatzean berrizkargarik gabe aldaketak sinkronizatu eta erabiltzailearen interakzio-egoera mantentzeko (ikus [Hizkuntza anitzeko eta dokumentazioko arauak](./i18n.md)).
- Osagaien arteko menpekotasunak bide erlatiboarekin zuzenean inportatzen dira (adibidez `import '../Btn/_.js'` edo `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) eta `webc add` transibo menpekotasunak automatikoki aztertzen ditu.

## 4. Estiloak eta ikonoak idaztea (`ui/<Comp>/_.styl`)

- [Estilo eta diseinu lauso arauak](./styl.md) jarraitu; `Lg` aldagai tokenak eta `Btn`/`Badge` klase izenak berriz erabiltzea du lehentasuna; osagaien arteko `@import` debekatuta dago.

## 5. Demo independentea eta dokumentazioa idaztea

- Demo arauak [Demo eta arazketa gida](./demo.md) ikus, hitzen eta README arauak [Hizkuntza eta dokumentazio arauak](./i18n.md) ikus.

## 6. Testak eta bisual onartzea

1. [ui.component.test.js](../../test/ui.component.test.js) fitxategian osagai berriren unitate-testak gehitu; `ui/` direktorioan gehiketak edo ezabaketak egitean edo osagaien arteko mendekotasunak aldatzean, [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) eta [cli.test.js](../../test/cli.test.js) sinkronizatutako eguneratzea egin.
2. Exekutatu `bun test` osagaien portaera balioztatzeko, bi urratsetako eraikuntza (`dl` -> `pub`), `add` menpekotasunen instalazioa eta erakuslearen webgunea eraikitzea.
3. Exekutatu `bun dev <Comp>` eta `bun dev`, ireki `http://127.0.0.1:3000` nabigatzailean, eta egiaztatu mahaigaineko (`1280x800`) eta mugikorraren (`390x844`) itxura.

## 7. Berrikusketa eta hizkuntza anitzeko itzulpena

- Erreferentziatu [JS kode-arauak](../../skill/js.md) eta [estilo eta diseinu jarraiko arauak](./styl.md), eta berrikusi kode errepikatua eta klase-izenen gatazkak.
- Txinesezko dokumentuak eta sarrerak onartuta egon direnean, exekutatu `bun run tran` gainerako hizkuntzako bertsioak sinkronikoki sortzeko.
