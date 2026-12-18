# Asinchronis modulio prijungimas ir bandymų iš naujo įkroviklis

Grynai JS asinchroninis „sandbox“ prisijungimo įrankis, prisijungimo metu automatiškai rodoma grynai CSS [Load](../Load/) įkėlimo animacija, taip pat tvarkomos dinaminio `import()` lenktyninės būsenos nutraukimo, klaidų sugavimo ir paspaudimų perbandymo mygtuko atvaizdavimo problemos, o atjungiant automatiškai atkuriamas modulių gyvavimo ciklas.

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
