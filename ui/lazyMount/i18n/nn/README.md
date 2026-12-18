# Asynkron modulmontering og lastar med nytt forsøk

Eit asynkront sandkasseverktøy for montering med rein JS. Under monteringa viser det automatisk ei rein CSS-[Load](../Load/)-lasterute, handterer konkurranseavbrot og feilfangst for dynamisk `import()`, og teiknar ein knapp for å prøve på nytt ved klikk. Ved avmontering blir livssyklusen til undermodulane automatisk rydda opp.

## Døme på bruk

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Lastinga mislukkast, klikk for å prøve på nytt'
)
```

## Parameter og returverdiar

- `host`: node for monteringscontainer
- `loader`: modullastingsfunksjon som returnerer eit Promise `() => import(...)`, må ha standardeksport `(dom) => unmount`
- `onReady`: valfri fullføringstilbakekalling (vert utløyst etter vellukka montering eller etter at «prøv igjen»-knappen er rendra)
- `errTextGet`: valfri funksjon for å lese feiltekst `() => string`
- Returnerer oppryddingsfunksjonen `unmount()`, som avbryt uferdig lasting og avmonterer monterte delvisningar
