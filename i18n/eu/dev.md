# Osagai garapen prozesua

Lau mailako osagai berriz erabiltzeko arkitektura eta garapen ziklo itxia.

## 1. Mailaketa eta kode partekatuaren berriz erabiltzea

- Plataforma oinarrizko maila [pkg/](../../pkg/): DOM oinarrikoak, erantzunazkotasuna, konpilatzailea eta eraikuntza tresnak gordetzen ditu; ez du gaika bisualak edo logika komertziala idazten
- JS huts tresna maila (`ui/<name>/`, kamela txiki izendapena, [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): osagaien artean berriz erabili ohi den JS huts portaera eta tresna logika gordetzen du; ez du `_.styl` eta `demo/`, lehen mailako modulutzat har daiteke `webc add`, CDN fitxategi bakarreko inportazioa eta erakustaldien webguneko "JS huts tresnak" atalean erakusteko
- Estilo oinarrizko osagaien geruza (`style` klasea, CamelCase izendapena): adibidez, [Lg](../../ui/Lg/) (diseinu-tokenak eta beira-materiala), [Bg](../../ui/Bg/) (kanbasa-ondo etengabea), [Btn](../../ui/Btn/) (botoi-sistema bateratua), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js`-k ez du JS esportaziorik, eta bere `_.styl`-aren eta estilo oinarrizko osagaien ondorio alderanzko inportazioak baino ez ditu egiten
- Interakzio eta eduki osagai maila (`ui` mota, kamela handi izendapena): oinarrizko estilo osagaiak eta JS huts tresna moduluzak berriz erabiltzen ditu, funtzio hutsen muntatze interfazea esportatzen du eta deskargatzeko eskuarria edo kontrol multzoa itzultzen du (eskuarri anitzeko tupla batean `unmount` azken lekuan jartzen da, 4 elementu edo gehiagotan izendun objektu bat itzultzen da)
- Erakustaldien webgune muntaketa maila [site/](../../site/): orrialde konfigurazioa [site.nt](../../site/site.nt), Pug eskuila eta sarrera scriptak gordetzen ditu; interakzio unibertsalak, oinarrikoak eta diseinua guztiz `ui/` edo `pkg/` ra behera mugitzen dira
- Demo diseinua partekatzen duena [ui/_demo/](../../ui/_demo/): `_` auzia osagaien `demo/` erabiltzeko diseinu orokorrak berriz erabiltzeko soilik (adib. `.DemoRow`, `.DemoCol`, `.DemoMsg`); konpilazioa eta banaketa prozesuak azpimarratutako auziak automatikoki ezabatzen ditu

## 2. Eskuipila eta direktorioen planifikazioa

- Berriak sortu aurretik, [ui/](../../ui/) atzean dagoen osagaiak eta [Osagaien indeitza](./README.md#内置组件) begiratu; berriz erabili daitekeen gaitasun oinarritzak berriz erabiltzea edo zabaltzea da lehentasuna.
- Komentua exekutatu direktorio eskuila sortzeko; osagai izenak kamela handi izendapenarekin (PascalCase):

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
  - Erakundeak eta kontsultak: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Gertakariak eta deskargatzea: `$on`, `$esc`, `$root`, `$un` (deskargatze funtzio anitzak bat egitea eta garbiketa idempotentea bermatzen)
- `document.createElement` deitua debekatuta; zerrenda dinamikoen azpitarteko garbiketa edo ordezketarako `$rm` edo `$clear` erabili, ez `.textContent = ''`-n oinarritu, nabigatzailearen eta testa ingurune burutuen portaera berdina bermatzeko.
- Datu interfazeak backendetik desberdinduta daude; datu lortzea eta egoera itzulketa parametroen bidez sartzen dira; kanpo zerrendak edo etiketak onartzen dituen osagaiak `(lang) => ...` kargatzailea edo `setList`/`setLabels`/`setTitle` bezalako in-situ eguneratze eskuarriak eutsi behar ditu, hizkuntza aldaketan berrkargatu gabe sinkroniazio-aldaketa eta erabiltzailearen interakzio egoera gordetzeko (xezkako [Hizkuntza eta dokumentazio arauak](./i18n.md)).
- Osagaien arteko menpekotasunak bide erlatiboarekin zuzenean inportatzen dira (adibidez `import '../Btn/_.js'` edo `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) eta `webc add` transibo menpekotasunak automatikoki aztertzen ditu.

## 4. Estiloak eta ikonoak idaztea (`ui/<Comp>/_.styl`)

- [Estilo eta diseinu lauso arauak](./styl.md) jarraitu; `Lg` aldagai tokenak eta `Btn`/`Badge` klase izenak berriz erabiltzea du lehentasuna; osagaien arteko `@import` debekatuta dago.

## 5. Demo independentea eta dokumentazioa idaztea

- Demo arauak [Demo eta arazketa gida](./demo.md) ikus, hitzen eta README arauak [Hizkuntza eta dokumentazio arauak](./i18n.md) ikus.

## 6. Testak eta bisual onartzea

1. [ui.components.test.js](../../test/ui.components.test.js) osagai berriaren unitate testak gehitu; `ui/` direktorioan gehiketak edo ezabatzeak edo osagaien arteko menpekotasun-aldaketak eragiten badira, [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) eta [cli.test.js](../../test/cli.test.js) ere sinkronizatuta eguneratu.
2. Exekutatu `bun test` osagaien portaera balioztatzeko, bi urratsetako eraikuntza (`dl` -> `pub`), `add` menpekotasunen instalazioa eta erakuslearen webgunea eraikitzea.
3. Exekutatu `bun dev <Comp>` eta `bun dev`, ireki `http://127.0.0.1:3000` nabigatzailean, eta egiaztatu mahaigaineko (`1280x800`) eta mugikorraren (`390x844`) itxura.

## 7. Berrikusketa eta hizkuntza anitzeko itzulpena

- Erreferentziatu [JS kode-arauak](../../skill/js.md) eta [estilo eta diseinu jarraiko arauak](./styl.md), eta berrikusi kode errepikatua eta klase-izenen gatazkak.
- Txinesezko dokumentuak eta sarrerak onartuta egon direnean, exekutatu `bun run tran` gainerako hizkuntzako bertsioak sinkronikoki sortzeko.
