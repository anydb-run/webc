# Asynkron modulmontering og gjenoppsøkningslaster

Et asynkront sanntidsmiljøverktøy skrevet ren JS som automatisk viser en ren CSS-[Load](../Load/)-ladeanimasjon under montering, håndterer konkurranseavbrudd, feilfangst og gjengivelse av en «Prøv igjen»-knapp for dynamisk `import()`, og automatisk rydder opp i undermodulenes livssyklus ved avmontering.

## Brukseksempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Lasting mislyktes, klikk for å prøve igjen'
)
```

## Parametere og returverdier

- `host`: Beholdernoden for montering
- `loader`: Modulinnlastingsfunksjon som returnerer et Promise `() => import(...)`, med standardeksport `(dom) => unmount`
- `onReady`: Valgfri ferdighetscallback som utløses etter vellykket montering eller gjengivelse av gjenoppsøkningsknappen
- `errTextGet`: Valgfri funksjon for å hente feilmelding `() => string`
- Returnerer en `unmount()`-ryddingsfunksjon som avbryter uferdig innlasting og avmonterer allerede monterte barnvisninger
