# Modulių išankstinis įkėlimas

`preload(loader)` grąžina `[load, peek]`. Įkėlimas pradedamas tik pirmą kartą iškvietus `load()`, o tos pačios moduliui atliekami lygiagretūs kvietimai naudoja tą patį `Promise`. Nepavykus, kitas kvietimas pradeda įkėlimą iš naujo. `peek()` sinchroniškai grąžina jau įkeltą modulį, o kol įkėlimas dar neužbaigtas – `undefined`.

`onIntent(button, load)` atlieka išankstinį įkėlimą, kai žymeklis patenka ant elemento, paspaudžiamas mygtukas arba elementas gauna klaviatūros fokusą, ir grąžina funkciją, panaikinančią stebėjimą. Rekomenduojama iš anksto įkelti tik modulius, o gavus naudotojo paspaudimą prašyti veiklos duomenų ir su `lazyView` arba `lazyDialog` rodyti laukimo bei bandymo iš naujo būsenas.

## Parametrai ir eksportai

- `loadCached(loader)` grąžina įkėlimo funkciją. Pirmasis ir lygiagretūs iškvietimai naudoja tą patį „Promise“; sėkmingai įkėlus, sinchroniškai grąžinama įkelta vertė, o nepavykus galima bandyti iš naujo. Tai tinka scenarijams, kuriuose reikia sinchroniškai pritvirtinti jau įkeltus komponentus.
- `loadOnce(loader)` grąžina tik įkėlimo funkciją ir tinka mygtukams bei iššokantiesiems langams, kuriems nereikia sinchroniškai perskaityti rezultato. Lygiagretūs kvietimai naudoja tą patį `Promise`, o nepavykus galima bandyti iš naujo.
- `preload(loader)`: `loader()` grąžina `Promise` arba laukiamą modulio importo rezultatą. `load()` grąžina bendrą įkėlimo `Promise`; įkėlimui nepavykus, talpykla išvaloma, kad kitas bandymas galėtų prasidėti, o `peek()` grąžina jau įkeltą modulį.
- `onIntent(el, load)`: stebi `el` įvykius `pointerenter`, `pointerdown` ir `focus` bei kviečia `load()`, o grąžina funkciją, panaikinančią stebėjimą. Įvykiui suveikus, įkėlimo klaidos ignoruojamos, tačiau atliekant oficialų įkėlimą `load()` vis tiek galima iškvietti dar kartą ir apdoroti klaidas.
