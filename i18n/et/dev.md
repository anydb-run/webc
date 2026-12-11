# Komponentide arendusprotsess

Neljakihiline taaskasutatavate komponentide arhitektuur ja suletud arendusitsükkel.

## 1. Kihtide jaotus ja ühise koodi taaskasutus

- Platformi primitiivide kiht [pkg/](../../pkg/): siia kuuluvad DOM-primitiivid, reaktiivsus, kompileerijad ja ehitustööriistad; visuaalseid teemasid ega ärilogikat siia ei kirjutata
- Puhta JS-i tööriistade kiht (`ui/<name>/`, camelCase-nimega, nt [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): siia kuuluvad komponentidevaheliselt taaskasutatavad puhta JS-i käitumised ja tööriistalogika; ei sisalda `_.styl` ega `demo/`, saab osaleda esmaklassilise moodulina `webc add` käiguga, CDN-i ühefaililise importimisega ning näitestaatsiooni „Puhta JS-i tööriistad" kategoorias
- Põhistiilikomponentide kiht (`style` klass, PascalCase-nimetus): näiteks [Lg](../../ui/Lg/) (disainitokenid ja klaasmaterjal), [Bg](../../ui/Bg/) (saumatu lõuenditaust), [Btn](../../ui/Btn/) (ühtne nuppsüsteem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` ei sisalda ühtegi JS-i eksporti, vaid impordib kõrvalmõjude pärast ainult oma `_.styl`-i ja põhistiilikomponendid
- Interaktiivsete ja sisuliste komponentide kiht (`ui`-klassid, PascalCase-nimega): taaskasutab põhilaadseid komponente ja puhta JS-i tööriistamooduleid, eksportib puhtaid funktsioone kinnitamiseks ning tagastab desinstallimishandli või juhtimiskogumi (mitme handli korral paigutatakse `unmount` viimasele kohale; nelja või enama elemendi korral tagastatakse nimetatud objekt)
- Näitestaatsiooni kokkupaneku kiht [site/](../../site/): säilitab lehekonfiguratsiooni [site.nt](../../site/site.nt), Pug-i skeleti ja sisenemisskriptid; kõik üldised interaktsioonid, primitiivid ja tüpograafia viiakse alla `ui/` või `pkg/`
- Ühised näidistüpograafiad [ui/_demo/](../../ui/_demo/): `_`-prefiksiga kataloogid kasutatakse ainult komponentide `demo/` jaoks ühiste paigutusestiilide taaskasutamiseks (nt `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompileerimis- ja levitamisprotsess jätab `_`-prefiksiga kataloogid automaatselt tähelepanuta

## 2. Skelettide loomine ja kataloogide planeerimine

- Enne uue loomist vaadake olemasolevaid komponente [ui/](../../ui/) ning [komponentide indeksit](./README.md#内置组件); võimaluse korral kasutage esmalt taaskasutatavaid põhivõimeid või laiendage neid.
- Käivitage kataloogiskeleti loomiseks käsk; komponendi nimi kasutab PascalCase-nime:

```sh
bun new Alert
```

- Kataloogistruktuuri kokkulepped:
  - `ui/<Comp>/_.js`: komponendi peamine sisenemispunkt
  - `ui/<Comp>/_.styl`: komponendi stiilid
  - `ui/<Comp>/demo/`: iseseisev eelvaate sisenemispunkt ja `demo/i18n/zh/_.nt` näidistermid (`dl`/`pub` ja `add` ignoreerivad need automaatselt)
  - `ui/<Comp>/i18n/zh/_.nt`: komponendi hiina keelsed termid (sisaldavad ainult komponendi enda kasutatavat teksti)
  - `ui/<Comp>/i18n/zh/README.md`: komponendi hiina keelne dokumentatsioon
  - `ui/<Comp>/svg/`: komponendi enda SVG-ikoonid (loodakse vajaduse korral)

## 3. Komponentide loogika kirjutamine (`ui/<Comp>/_.js`)

- Enne arendamist lugege [JS-i koodistandardeid](../../skill/js.md) (puhtad funktsioonid ilma `class`-ita, noolefunktsioonid, `const`-deklaratsioonide ühendamine, loendimuutujate lõpp `_li`-ga, ingliskeelsed kommentaarid).
- Sõlmede, päringute ja puhastamise primitiivid imporditakse ühtselt moodulist [dom](../../ui/dom/) (`../dom/_.js`):
  - Konteinerid ja sildid: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operatsioonid ja päringud: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Sündmused ja desinstallimine: `$on`, `$esc`, `$root`, `$un` (ühendab mitu desinstallimistööd ja tagab idempotentsed puhastused)
- Otsest `document.createElement`-i kasutamist ei lubata; dünaamiliste loendialamnode'ite puhastamisel või asendamisel kasutage `$rm` või `$clear`, mitte `.textContent = ''`, et tagada brauseri ja pealetu testimiskeskkonna ühene käitumine.
- Andmevahendid ja tagasüsteemid on lahutatud; andmete hankimine ja oleku tagasiside edastatakse parameetritena. Komponendid, mis võtavad vastu väliseid loendeid või silde, peavad toetama `(lang) => ...` laadurit või pakkuma kohapealseid uuendushandleid nagu `setList`/`setLabels`/`setTitle`, et keele vahetamisel muudatused sünkroonituks ilma lehte värskendamata ja kasutaja interaktsiooni olek säiliks (vt lähemalt [mitmekeelsuse ja dokumentatsiooni standardeid](./i18n.md)).
- Komponentidevahelised sõltuvused imporditakse otse suhteliste teedega (nt `import '../Btn/_.js'` või `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) ja `webc add` lahendavad transitiivseid sõltuvusi automaatselt.

## 4. Stiilide ja ikoonide kirjutamine (`ui/<Comp>/_.styl`)

- Järgige [stiilide ja sügavuseta disaini standardeid](./styl.md), kasutage eelistatult `Lg` variabli tokeneid ning `Btn`/`Badge` klassinimesid; komponentidevaheline `@import` on keelatud.

## 5. Iseseisva näidise ja dokumentatsiooni kirjutamine

- Näidiste standardid leiate [näidiste ja veaotsingu juhendist](./demo.md); terminite ja README standardid leiate [mitmekeelsuse ja dokumentatsiooni standarditest](./i18n.md).

## 6. Testimine ja visuaalne vastuvõtmine

1. Lisage uute komponentide üksustestid faili [ui.components.test.js](../../test/ui.components.test.js); `ui/` kataloogi lisamiste või eemaldamiste ning komponentidevaheliste sõltuvuste muudatuste korral uuendage samuti [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) ja [cli.test.js](../../test/cli.test.js).
2. Käivita `bun test`, et kontrollida komponentide käitumist, kaheetapilist ehitamist (`dl` -> `pub`), `add`-sõltuvuste paigaldamist ja näidissaidi ehitamist.
3. Käivita `bun dev <Comp>` ja `bun dev`, ava brauseris `http://127.0.0.1:3000` ning kontrolli töölauavaadet (`1280x800`) ja mobiilivaadet (`390x844`).

## 7. Ülevaatamine ja mitmekeelne tõlkimine

- Võrdle [JS-i koodistiili](../../skill/js.md) ja [stiili ning sujuva disaini juhendiga](./styl.md) ning vaata üle dubleeriv kood ja klassinimede konfliktid.
- Pärast hiinakeelse dokumentatsiooni ja terminite lõplikku kinnitamist käivita `bun run tran`, et sünkroonitult genereerida ülejäänud keeleversioonid.
