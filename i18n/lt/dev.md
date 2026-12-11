# Komponentų kūrimo procesas

Keturių sluoksnių daugkart naudojamų komponentų architektūra ir uždarojo ciklo kūrimas.

## 1. Sluoksnių hierarchija ir bendrojo kodo daugkart naudojimas

- Platformos pirmykščių funkcijų sluoksnis [pkg/](../../pkg/): DOM pirmykščių funkcijų, reaktyvumo, kompiliatoriaus ir statinio įrankių talpykla; vizualios temos ar verslo logikos nekuriami
- Gryno JS įrankių sluoksnis (`ui/<name>/`, mažasis camelCase pavadinimas, pvz., [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): talpina tarp komponentų naudojamą gryną JS elgesį ir įrankių logiką; neįtraukia `_.styl` ir `demo/`, gali dalyvauti kaip pirmosios klasės modulis `webc add`, CDN vieno failo importas bei demonstracinio tinklapio „Gryni JS įrankiai" kategorijos rodinyje
- Pagrindinių stilių komponentų sluoksnis (`style` klasė, CamelCase pavadinimai): pvz., [Lg](../../ui/Lg/) (dizaino žetonai ir stiklo medžiaga), [Bg](../../ui/Bg/) (besiūlė drobės fonas), [Btn](../../ui/Btn/) (vieninga mygtukų sistema), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` neturi jokių JS eksportų – tik importuoja savo `_.styl` ir pagrindinių stilių komponentų šalutinį poveikį
- Interaktyviųjų ir turinio komponentų sluoksnis (`ui` klasė, Didysis CamelCase pavadinimas): naudoja pamatinius stiliaus komponentus ir gryno JS įrankių modulius, eksportuoja gryną funkcijų prijungimo sąsają ir grąžina atjungimo rankenėlę arba kontrolės rinkinį (daugelio rankenėlių tuplėje `unmount` dedamas paskutinis, 4 ir daugiau elementų – grąžinamas pavadintu objektu)
- Demonstracinio tinklapio surinkimo sluoksnis [site/](../../site/): saugo puslapio konfigūraciją [site.nt](../../site/site.nt), Pug šabloną ir įėjimo skriptus; bendros interakcijos, pirmykštės funkcijos ir išdėstymas visiškai perkelti į `ui/` arba `pkg/`
- Bendras demonstracijos išdėstymas [ui/_demo/](../../ui/_demo/): katalogas su `_` priešdėliu skirtas tik komponentų `demo/` bendrųjų išdėstymo stiliaus (pvz., `.DemoRow`, `.DemoCol`, `.DemoMsg`) daugkart naudojimui; kompiliavimo ir paskirstymo procesas automatiškai ignoruoja katalogus su pabraisukės priešdėliu

## 2. Šablonas ir katalogų planas

- Prieš kuriant naują, ištyrinkite [ui/](../../ui/) esamus komponentus ir [Komponentų indeksą](./README.md#pagalbiniai-komponentai); prioritetiškai daugkart naudokite arba pleiskite esamą funkcionalumą.
- Vykdykite komandą, kad sukurtumėte katalogų šabloną; komponentų pavadinimai naudoja Didįjį CamelCase (PascalCase):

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

- Prieš kuriant perskaitykite [JS kodavimo taisykles](../../skill/js.md) (grynės funkcijos be `class`, rodyklių funkcijos, susietos `const` deklaracijos, sąrašų kintamieji baigiasi `_li`, angliškų kalbos komentarai).
- Mazgai, užklausos ir valymas vieningai importuojami iš [dom](../../ui/dom/) (`../dom/_.js`) kaip pirminiai elementai:
  - Kontaineriai ir etiketės: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacijos ir užklausos: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Įvykiai ir atjungimas: `$on`, `$esc`, `$root`, `$un` (agreguoja kelis atjungimo funkcijas ir užtikrina idempotentinį valymą)
- Tiesiogiai kviepti `document.createElement` draudžiama; valydami arba keisdami dinamiškų sąrašų dukterinius mazgus naudokite `$rm` arba `$clear`, nepatikėkite `.textContent = ''`, kad elgsenė būtų vienoda naršyklėje ir begalvos testavimo aplinkoje.
- Duomenų sąsaja atskirta nuo galinės sistemos; duomenų gavimas ir būsenos atgaliniai ryšiai perduodami parametrais; komponentai, priimantys išorinius sąrašus ar etiketes, turi palaikyti `(lang) => ...` įkėlimo įkroviklį arba pateikti `setList`/`setLabels`/`setTitle` ir pan. vietinio atnaujinimo rankenėles, kad perkėlus kalbą pokyčiai sinchronizuotųsi be perskaitymo, išlaikant vartotojo interakcijos būseną (žr. [Daugkalbystės ir dokumentavimo taisyklės](./i18n.md)).
- Tarp komponentų priklausomybes importuokite tiesioginiu relative kelio (pvz., `import '../Btn/_.js'` arba `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) ir `webc add` automatiškai sprendžia perdaviamas priklausomybes.

## 4. Stilių ir piktogramų rašymas (`ui/<Comp>/_.styl`)

- Sekite [Stilių ir besiūlės dizaino taisykles](./styl.md); prioritetiškai daugkart naudokite `Lg` žetonus ir `Btn`/`Badge` klases, tarp komponentų `@import` draudžiama.

## 5. Nepriklausomos demonstracijos ir dokumentacijos rašymas

- Demonstracijos taisyklės – [Demonstracijos ir derinimo gairės](./demo.md); žodynėlio ir README taisyklės – [Daugkalbystės ir dokumentavimo taisyklės](./i18n.md).

## 6. Testavimas ir vizualinis patvirtinimas

1. Pridėkite naujų komponentų vienetinius testus [ui.components.test.js](../../test/ui.components.test.js); keičiant `ui/` kataloge esančius komponentus arba tarp komponentų priklausomybes, sinchronizuotai atnaujinami [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) ir [cli.test.js](../../test/cli.test.js).
2. Paleiskite `bun test` ir patikrinkite komponentų elgesį, dviejų žingsnių sudarymą (`dl` -> `pub`), `add` priklausomybių diegimą bei demonstracinės svetainės generavimą.
3. Vykdykite `bun dev <Comp>` ir `bun dev`, naršyklėje atidarykite `http://127.0.0.1:3000` ir patikrinkite desktopo (`1280x800`) bei mobilausjo (`390x844`) režimus.

## 7. Peržiūra ir daugybinių kalbų vertimas

- Atsižvelgdami į [JS kodavimo taisykles](../../skill/js.md) ir [stilių bei bešluostio dizaino gaires](./styl.md), peržiūrėkite dubliuojamą kodą ir klasių pavadinimų konfliktus.
- Patvirtinus kinų kalbos dokumentų ir terminų galutines versijas, paleiskite `bun run tran`, kad sinchronizuotai sugeneruotumėte likusių kalbų versijas.
