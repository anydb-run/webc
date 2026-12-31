# Komponentide arendusprotsess

Neljakihiline taaskasutatavate komponentide arhitektuur ja suletud arendusitsükkel.

## 1. Kihtide jaotus ja ühise koodi taaskasutus

- Platvormi primitiivide kiht [pkg/](../../../pkg/): sisaldab kompilaatorit, käituskeskkonna primitiive ja ehitustööriistu; visuaalseid teemasid ega ärilogikat siia ei kirjutata
- Puhta JS-i tööriistakiht (`ui/<name>/`, kameel-nimetus, näiteks [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): sisaldab komponentidevaheliselt taaskasutatavaid puhta JS-i käitumisi ja tööriistalogikat; ei sisalda `_.styl` ega `demo/`, võib esimese järgu moodulina osaleda käskluses `webc add` ja CDN-i ühefaililises impordis; näidessaidil liigitatakse need kasutuse järgi näiteks „puhade skriptide" või „päringute ja ruuterite" alla
- Põhistiilikomponentide kiht (`style` klass, PascalCase-nimetus): näiteks [Lg](../../../ui/Lg/) (disainitokenid ja klaasmaterjal), [Bg](../../../ui/Bg/) (saumatu lõuenditaust), [Btn](../../../ui/Btn/) (ühtne nuppsüsteem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` ei sisalda ühtegi JS-i eksporti, vaid impordib kõrvalmõjude pärast ainult oma `_.styl`-i ja põhistiilikomponendid
- Interaktiivsete ja sisuliste komponentide kiht (`ui`-klassid, PascalCase-nimega): taaskasutab põhilaadseid komponente ja puhta JS-i tööriistamooduleid, eksportib puhtaid funktsioone kinnitamiseks ning tagastab desinstallimishandli või juhtimiskogumi (mitme handli korral paigutatakse `unmount` viimasele kohale; nelja või enama elemendi korral tagastatakse nimetatud objekt)
- Näitestaatsiooni kokkupaneku kiht [site/](../../../site/): säilitab lehekonfiguratsiooni [site.nt](../../../site/site.nt), Pug-i skeleti ja sisenemisskriptid; kõik üldised interaktsioonid, primitiivid ja tüpograafia viiakse alla `ui/` või `pkg/`
- Jagatud näidiste paigutus [ui/_demo/](../../../ui/_demo/): `_` eesliitega kataloog on mõeldud komponentide `demo/` jaoks taaskasutatavate näidisede andmete genereerimise funktsioonide ja ühiste paigutusestiilide jaoks (nt `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompileerimis- ja levitamisprotsess jätavad aluskirjaviga eesliitega kataloogid automaatselt vahele

## 2. Skelettide loomine ja kataloogide planeerimine

- Enne uue loomist vaadake olemasolevaid komponente [ui/](../../../ui/) ning [komponentide indeksit](../README.md#内置组件); võimaluse korral kasutage esmalt taaskasutatavaid põhivõimeid või laiendage neid.
- Stiilraamistik uuendab automaatselt [komponentide rühma](../../../site/compGroup.js). Väikese kameeliregistri tööriistad lisatakse rühma `cat_js` ja suure kameeliregistri komponendid rühma `cat_ui`; olemasoleva rühma saab määrata ka parameetriga `--cat`. Käivitage hoidla juurkataloogis `bun new motionCurve`, et luua väikese kameeliregistri puhtalt skriptipõhine komponent. Stiilraamistik loob ainult failid `_.js` ja `i18n/zh/README.md`. Asendage näitefunktsioonid ning kontrollige eraldi importimist ja tegelikku kasutamist. Võite võtta eeskuju komponentidest [ease](../../../ui/ease/) ja [textSegment](../../../ui/textSegment/).
- Stiilide ja demodega komponendid kasutavad PascalCase nime. Käivitage järgmine käsurea, et genereerida täielik kataloog.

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

- Enne arendamist lugege [JS-i koodistandardeid](../../../skill/js.md) (puhtad funktsioonid ilma `class`-ita, noolefunktsioonid, `const`-deklaratsioonide ühendamine, loendimuutujate lõpp `_li`-ga, ingliskeelsed kommentaarid).
- Sõlmede, päringute ja puhastamise primitiivid imporditakse ühtselt moodulist [dom](../../../ui/dom/) (`../dom/_.js`):
  - Konteinerid ja sildid: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Toimingud ja päringud: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Sündmused ja lahtivõtt: `$on`, `$esc`, `$root`, `$un` (koondab mitu lahtivõtufunktsiooni ja tagab idempotentse puhastuse), `$unPush` (kogub ainult funktsioonitüüpi valikulisi lahtivõtukäepidemeid)
- Otsest `document.createElement`-i kasutamist ei lubata; dünaamiliste loendialamnode'ite puhastamisel või asendamisel kasutage `$rm` või `$clear`, mitte `.textContent = ''`, et tagada brauseri ja pealetu testimiskeskkonna ühene käitumine.
- Komponendid ei tohi otse äri taotlusi saata. Nõutavad liidesed antakse positsioonipõhiselt üle `init(load, submit)`-ile, sama valikulise funktsionaalsuse tagasikutsed antakse ükssidakuti positsioonipõhiselt üle `setXxx(a, b, c)`-ile ning registreeritakse ja tühistatakse tervikuna. Demo pakub kohalikke andmeid, tootmisveebisait süstib taotluse tagasikutsed ise. Täieliku näite vt [Komponendiarenduse juhend](../../../skill/webc.md).
- Komponendid, mis võtavad vastu väliseid loendeid või sildisid, peavad toetama laadijat `(lang) => ...` või pakkuma kohapealset uuendamishandlit, näiteks `init(title, item_li)`; iseseisev olek uuendatakse funktsiooniga `setActive`, et keele vahetamisel muudatused sünkroonituks ilma lehte värskendamata ja kasutaja interaktsiooni olek säiliks (vt lähemalt [mitmekeelsuse ja dokumentatsiooni eeskirju](./i18n.md)).
- Komponentidevahelised sõltuvused imporditakse otse suhteliste teedega (nt `import '../Btn/_.js'` või `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) ja `webc add` lahendavad transitiivseid sõltuvusi automaatselt.

## 4. Stiilide ja ikoonide kirjutamine (`ui/<Comp>/_.styl`)

- Järgige [stiilide ja sügavuseta disaini standardeid](./styl.md), kasutage eelistatult `Lg` variabli tokeneid ning `Btn`/`Badge` klassinimesid; komponentidevaheline `@import` on keelatud.

## 5. Iseseisva näidise ja dokumentatsiooni kirjutamine

- Näidiste standardid leiate [näidiste ja veaotsingu juhendist](./demo.md); terminite ja README standardid leiate [mitmekeelsuse ja dokumentatsiooni standarditest](./i18n.md).

## 6. Testimine ja visuaalne vastuvõtmine

1. Lisa [ui.component.test.js](../../../test/ui.component.test.js) uuside komponentide ühikuteste; kui muudatused hõlmavad `ui/` kataloogi lisamist või eemaldamist või komponentidevaheliste sõltuvuste muutusi, uuenda samuti [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) ja [cli.test.js](../../../test/cli.test.js).
2. Käivita `bun test`, et kontrollida komponentide käitumist, kaheetapilist ehitamist (`dl` -> `pub`), `add`-sõltuvuste paigaldamist ja näidissaidi ehitamist.
3. Käivita `bun dev <Comp>` ja `bun dev`, ava brauseris `http://127.0.0.1:3000` ning kontrolli töölauavaadet (`1280x800`) ja mobiilivaadet (`390x844`).

## 7. Ülevaatamine ja mitmekeelne tõlkimine

- Võrdle [JS-i koodistiili](../../../skill/js.md) ja [stiili ning sujuva disaini juhendiga](./styl.md) ning vaata üle dubleeriv kood ja klassinimede konfliktid.
- Pärast hiinakeelse dokumentatsiooni ja terminite lõplikku kinnitamist käivita `bun run tran`, et sünkroonitult genereerida ülejäänud keeleversioonid.
