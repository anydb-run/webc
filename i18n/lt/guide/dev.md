# Komponentų kūrimo procesas

Keturių sluoksnių daugkart naudojamų komponentų architektūra ir uždarojo ciklo kūrimas.

## 1. Sluoksnių hierarchija ir bendrojo kodo daugkart naudojimas

- Platformos pirminių elementų sluoksnis [pkg/](../../../pkg/): kompiliatoriai, vykdomojo laiko pirminiai elementai ir kūrimo įrankiai; vizualinių temų ar verslo logikos nėra
- Švaraus JS įrankių sluoksnis (`ui/<name>/`, camelCase pavadinimai, pvz., [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): tarp komponentų naudojama švaraus JS elgsena ir įrankių logika; `_.styl` ir `demo/` nėra, gali dalyvauti kaip pirmojo lygio moduliai `webc add` ir vieno failo CDN importe; demonstracinėje svetainėje pagal paskirtį priskiriamas „švarių skriptų" arba „prašymų ir maršrutizavimo" kategorijoms
- Pagrindinių stilių komponentų sluoksnis (`style` klasė, CamelCase pavadinimai): pvz., [Lg](../../../ui/Lg/) (dizaino žetonai ir stiklo medžiaga), [Bg](../../../ui/Bg/) (besiūlė drobės fonas), [Btn](../../../ui/Btn/) (vieninga mygtukų sistema), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` neturi jokių JS eksportų – tik importuoja savo `_.styl` ir pagrindinių stilių komponentų šalutinį poveikį
- Interaktyviųjų ir turinio komponentų sluoksnis (`ui` klasė, Didysis CamelCase pavadinimas): naudoja pamatinius stiliaus komponentus ir gryno JS įrankių modulius, eksportuoja gryną funkcijų prijungimo sąsają ir grąžina atjungimo rankenėlę arba kontrolės rinkinį (daugelio rankenėlių tuplėje `unmount` dedamas paskutinis, 4 ir daugiau elementų – grąžinamas pavadintu objektu)
- Demonstracinio tinklapio surinkimo sluoksnis [site/](../../../site/): saugo puslapio konfigūraciją [site.nt](../../../site/site.nt), Pug šabloną ir įėjimo skriptus; bendros interakcijos, pirmykštės funkcijos ir išdėstymas visiškai perkelti į `ui/` arba `pkg/`
- Bendras demonstracinis išdėstymas [ui/_demo/](../../../ui/_demo/): `_` priešprefikso katalogas skirtas komponentų `demo/` pavyzdinių duomenų generavimo funkcijoms ir bendriems išdėstymo stiliams (pvz., `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompiliavimo ir platinimo procesas automatiškai ignoruoja pabrėžimo brūkšnelio priešprefikso katalogus

## 2. Šablonas ir katalogų planas

- Prieš kuriant naują, ištyrinkite [ui/](../../../ui/) esamus komponentus ir [Komponentų indeksą](../README.md#pagalbiniai-komponentai); prioritetiškai daugkart naudokite arba pleiskite esamą funkcionalumą.
- Pastolavimas automatiškai atnaujina [komponentų grupę](../../../site/compGroup.js). Mažosios kupranugarinės priemonės priskiriamos `cat_js`, didžiosios kupranugarinės komponentai – `cat_ui`; taip pat galima nurodyti esamą grupę naudojant `--cat`. Projekto šakniniame kataloge paleiskite `bun new motionCurve`, kad sukurtumėte mažosios kupranugarinės grynojo skripto komponentą. Pastolavimas sugeneruos tik `_.js` ir `i18n/zh/README.md`. Pakeiskite pavyzdines funkcijas ir atskirai patikrinkite savarankišką importavimą bei realų kviečiančiąją pusę. Galite remtis [ease](../../../ui/ease/) ir [textSegment](../../../ui/textSegment/).
- Komponentai su stiliais ir demonstracijomis naudoja didžiąją kupinę raštą; įvykdykite toliau pateiktą komandą, kad sukurtumėte visą katalogą.

```sh
bun new Alert
```

- Katalogų struktūros taisyklės:
  - `ui/<Comp>/_.js`: komponento pagrindinė įėjimo vieta
  - `ui/<Comp>/_.styl`: komponento stiliai
  - `ui/<Comp>/demo/`: nepriklausoma peržiūros įėjimo vieta ir `demo/i18n/zh/_.nt` demonstracijos žodynėlis (`dl`/`pub` bei `add` automatiškai ignoruojami)
  - `ui/<Comp>/i18n/zh/_.nt`: komponento kinų kalbos žodynėlis (tik komponento pagrindinėje dalyje naudojami tekstai)
  - `ui/<Comp>/i18n/zh/README.md`: komponento kinų kalbos dokumentacija
  - `ui/<Comp>/svg/`: komponento naudojami SVG piktogramos (kuriamos pagal poreikį)

## 3. Komponento logikos rašymas (`ui/<Comp>/_.js`)

- Prieš kuriant perskaitykite [JS kodavimo taisykles](../../../skill/js.md) (grynės funkcijos be `class`, rodyklių funkcijos, susietos `const` deklaracijos, sąrašų kintamieji baigiasi `_li`, angliškų kalbos komentarai).
- Mazgai, užklausos ir valymas vieningai importuojami iš [dom](../../../ui/dom/) (`../dom/_.js`) kaip pirminiai elementai:
  - Kontaineriai ir etiketės: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Veiksmai ir užklausos: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Įvykiai ir atšaukimas: `$on`, `$esc`, `$root`, `$un` (apjungia kelis atšaukimo funkcijas ir užtikrina idempotentinį valymą), `$unPush` (renka tik funkcijų tipo neprivalomus atšaukimo tvarkiklius)
- Tiesiogiai kviepti `document.createElement` draudžiama; valydami arba keisdami dinamiškų sąrašų dukterinius mazgus naudokite `$rm` arba `$clear`, nepatikėkite `.textContent = ''`, kad elgsenė būtų vienoda naršyklėje ir begalvos testavimo aplinkoje.
- Komponentams draudžiama tiesiogiai siųsti verslo užklausas. Privalomos sąsajos perduodamos pagal argumentų vietą į `init(load, submit)`, to paties nepriklausomo funkcionalumo atšaukiamieji perduodami pagal argumentų vietą iškart į `setXxx(a, b, c)`, o visa grupė registruojama ir atregistruojama. Demonstacija teikia vietinius duomenis, oficiali svetainė pati įterpia užklausų atšaukiamuosius. Pilnas pavyzdys – [Komponenčių kūrimo gidas](../../../skill/webc.md).
- Komponentai, priimantys išorinius sąrašus ar žymas, turi palaikyti `(lang) => ...` įkėliklus arba pateikti vietoje atnaujinimo rankenėles, pvz., `init(title, item_li)`; nepriklausoma būsena atnaujinama per `setActive`, kad perjungiant kalbą pakeitimai sinchronizuotųsi be atnaujinimo ir išliktų vartotojo sąveikos būsena (žr. [Daikalbinio ir dokumentacijos specifikacijos](./i18n.md)).
- Tarp komponentų priklausomybes importuokite tiesioginiu relative kelio (pvz., `import '../Btn/_.js'` arba `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) ir `webc add` automatiškai sprendžia perdaviamas priklausomybes.

## 4. Stilių ir piktogramų rašymas (`ui/<Comp>/_.styl`)

- Sekite [Stilių ir besiūlės dizaino taisykles](./styl.md); prioritetiškai daugkart naudokite `Lg` žetonus ir `Btn`/`Badge` klases, tarp komponentų `@import` draudžiama.

## 5. Nepriklausomos demonstracijos ir dokumentacijos rašymas

- Demonstracijos taisyklės – [Demonstracijos ir derinimo gairės](./demo.md); žodynėlio ir README taisyklės – [Daugkalbystės ir dokumentavimo taisyklės](./i18n.md).

## 6. Testavimas ir vizualinis patvirtinimas

1. Papildykite naujų komponentų vienetinius testus [ui.component.test.js](../../../test/ui.component.test.js) faile; kai `ui/` kataloge pridedami arba šalinami failai arba keičiamos tarpkomponentinės priklausomybės, sinchronizuotai atnaujinkite [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) ir [cli.test.js](../../../test/cli.test.js).
2. Paleiskite `bun test` ir patikrinkite komponentų elgesį, dviejų žingsnių sudarymą (`dl` -> `pub`), `add` priklausomybių diegimą bei demonstracinės svetainės generavimą.
3. Vykdykite `bun dev <Comp>` ir `bun dev`, naršyklėje atidarykite `http://127.0.0.1:3000` ir patikrinkite desktopo (`1280x800`) bei mobilausjo (`390x844`) režimus.

## 7. Peržiūra ir daugybinių kalbų vertimas

- Atsižvelgdami į [JS kodavimo taisykles](../../../skill/js.md) ir [stilių bei bešluostio dizaino gaires](./styl.md), peržiūrėkite dubliuojamą kodą ir klasių pavadinimų konfliktus.
- Patvirtinus kinų kalbos dokumentų ir terminų galutines versijas, paleiskite `bun run tran`, kad sinchronizuotai sugeneruotumėte likusių kalbų versijas.
