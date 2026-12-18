# Asynkron modulmontering och återförsöksomponent

Ett asynkront sandlådemonteringsverktyg i ren JS som under monteringen automatiskt visar en ren CSS-[Load](../Load/)-laddningsanimation samt hanterar avbrytning vid race conditions, felfångning och renderar en knapp för att försöka igen vid klick för dynamiska `import()`-anrop, och som vid avmontering automatiskt återställer undermodulernas livscykel.

## Användningsexempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laddning misslyckades, klicka för att försöka igen'
)
```

## Parametrar och returvärden

- `host`: monteringsbehållarens nod
- `loader`: modulbelastningsfunktion som returnerar ett Promise `() => import(...)`, måste ha standardexport `(dom) => unmount`
- `onReady`: valfri slutförandecallback (anropas efter lyckad montering eller rendering av återförsök-knappen)
- `errTextGet`: valfri funktion för att läsa felmeddelande `() => string`
- Returnerar en `unmount()`-rengöringsfunktion som avbryter pågående laddningar och avmonterar redan monterade undervyer
