# Asynkron modulmontering og genindlæsningsloader

Et asynkront sandbox-monteringsværktøj i ren JS, som automatisk viser en CSS-baseret [Load](../Load/)-indlæsningsanimation under monteringen og håndterer race condition-afbrydelser, fejlfangst og gengivelse af en genforsøgs-knap ved dynamisk `import()`. Ved afinstallation frigøres undermodulernes livscyklus automatisk.

## Brugseksempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Indlæsning fejlede. Klik for at prøve igen'
)
```

## Parametre og returværdier

- `host`: monteringsbeholderens node
- `loader`: modulindlæsningsfunktion, der returnerer et Promise `() => import(...)`, skal eksportere standard `(dom) => unmount`
- `onReady`: valgfri færdiggøringscallback (udløses efter succesfuld montering eller rendering af genindlæsningsknappen)
- `errTextGet`: valgfri funktion til hentning af fejltekst `() => string`
- Returnerer oprydningsfunktionen `unmount()`, som afbryder ufuldstændige indlæsninger og afinstallerer allerede monterede subvisninger
