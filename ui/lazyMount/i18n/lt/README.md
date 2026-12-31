# Asinchronis modulio prijungimas ir bandymų iš naujo įkroviklis

Įkėlimo metu iškart rodomas [Load](../Load/), nepavykus – rodomas „Bandyti iš naujo" mygtukas. Atkėlus, vėliau gauti rezultatai yra ignoruojami.

## Integruavimo pagrindiniai punktai

Būtini parametrai yra hostas ir `loader(signal)`. Įkėlėjas grąžina modulį, kurio numatytoji funkcija priima hostą ir gali grąžinti atkėlimo funkciją. Pasirinktinė `onReady()` funkcija vykdoma tiek po sėkmingo įkėlimo, tiek po „Bandyti iš naujo" mygtuko parodymo. `errTextGet()` pateikia bandymo iš naujo tekstą. Iškvius atkėlimo funkciją, vėliau atvykę moduliai nebebus prijungiami.

## Naudojimo pavyzdys

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Įkėlimas nepavyko, spustelėkite, kad bandytumėte iš naujo'
)
```

## Parametrai ir grąžinamosios reikšmės

- `host`: prijungimo konteinerio mazgas
- `loader`: modulio įkėlimo funkcija, grąžinanti `Promise` (`() => import(...)`), kuri pagal nutylėjimą privalo eksportuoti `(dom) => unmount`
- `onReady`: neprivalomas užbaigimo grįžtamasis skambutis (suveikia sėkmingai prijungus arba atvaizdavus bandymo iš naujo mygtuką)
- `errTextGet`: neprivaloma klaidos teksto gavimo funkcija `() => string`
- Grąžina `unmount()` valymo funkciją, kuri nutraukia nebaigtą įkėlimą ir atjungia jau prijungtus subvaizdus

## Vienalaikis modulių ir duomenų įkėlimas

`lazyView(host, load, render, failed?, onReady?, target?)` specialioje konteineryje rodo laukimo būseną. Kiekvieno bandymo metu į `load` perduodamas naujas `AbortSignal`. Sėkmės atveju iškviečiama `render(result)`, kuri gali grąžinti valymo funkciją. Jei reikia pasirinktinio „Bandyti iš naujo" mygtuko, perduokite `failed(button, host)`. `target` nurodo mazgą, žymintį užimtumo būseną.

Iš [Box](../Box/) atvaizdavimo grąžinamojoje funkcijoje iškviečiant `lazyDialog(card, load, render, failed?)`, iššokantis langas iškart gauna fokusą ir ženklinamas `aria-busy`. Grąžinamą valymo funkciją perduokite iššokančiam langui, kad jį uždarius užklausa būtų atšaukiama.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Prireikus prijungti prie esamo turinio

`lazyCached(host, un_li, [load, peek], render)` naudojamas kartu su [preload](../preload/). Turint kešę, atvaizduojama sinchroniškai; pirmą kartą kraunant, laikiname mazge rodomas progresas. Nepavykus įkėliui, paspaudus „Bandyti iš naujo", iškviestina įkėlio funkcija. Vaiko vaizdo valymo funkciją įdėkite į tą pačią `un_li`, kad paliekant puslapį ji būtų išleista kartu. Jei nereikia sinchroniškai skaityti kešės, galima tiesiogiai naudoti `lazySlot(host, un_li, load, render)`.

## Lygiagretus įkėlimas

`lazyGroup(host, un_li, load_li, render)` vienu metu iškviečia visas įkėlimo funkcijas, dalindamasis vienu įkėlimo rodikliu. Visiems rezultatams paruošus, `render` juos priima masyve pagal pradinę tvarką. Jei visos įkėlimo funkcijos grįžta sinchroniškai, atvaizduojama iškart. Kuriam nepavykus, galima iš naujo bandyti visą grupę; derinant su [loadCached](../preload/), galima iš naujo panaudoti jau sėkmingai gautus rezultatus. Atsijungus vėluojantys rezultatai ignoruojami.

`lazyCached` ir `lazySlot` paskutinis neprivalomas parametras `progress` pagal nutylėjimą yra `true`. Papildomam turiniui, kuris netrukdo pagrindiniam veiksmui, galima perduoti `false`, kad nebus rodomas įkėlimo rodiklis; nepavykus vis tiek rodomas bandymo iš naujo mygtukas.
