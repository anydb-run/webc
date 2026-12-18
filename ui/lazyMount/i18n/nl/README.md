# Asynchrone module-mounting en herlaadloader

Een asynchrone sandbox-mountingtool in pure JS die tijdens het mounten automatisch een pure CSS [Load](../Load/)-laadanimatie weergeeft, en die race conditions bij dynamische `import()`-aanroepen afhandelt, fouten opvangt en een herstartknop rendert. Bij het onmounten worden de levenscycli van de submodules automatisch opgeruimd.

## Gebruiksvoorbeeld

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laden mislukt, klik om opnieuw te proberen'
)
```

## Parameters en retourwaarde

- `host`：het container-node-element voor mounting
- `loader`：een module-laadfunctie die een Promise retourneert `() => import(...)`, met een standaardexport van `(dom) => unmount`
- `onReady`：optionele callback die wordt getriggerd na succesvolle mounting of het renderen van de "opnieuw proberen"-knop
- `errTextGet`：optionele functie voor het ophalen van de foutmelding `() => string`
- retourneert de `unmount()`-functie die onvoltooide laadacties annuleert en reeds gemounte subviews ontkoppelt
