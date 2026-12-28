# Asynchrone module-mounting en herlaadloader

Bij het laden wordt [Load](../Load/) direct getoond; bij een mislukking verschijnt een herlaadknop. Na het verwijderen worden vertraagde resultaten genegeerd.

## Belangrijke integratiepunten

De verplichte parameters zijn de host en `loader(signal)`. De loader retourneert een module, waarvan de standaardfunctie de host accepteert en een verwijderingsfunctie kan retourneren. Zowel bij een geslaagde lading als na het tonen van de herlaadknop wordt de optionele `onReady()` uitgevoerd. `errTextGet()` levert de herlaadtekst. Nadat de verwijderingsfunctie is aangeroepen, worden vertraagde modules niet meer gemount.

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

## Modules en data tegelijk laden

`lazyView(host, load, render, failed?, onReady?, target?)` toont een wachtstatus in een gespecialiseerde container. Bij elke poging wordt een nieuwe `AbortSignal` aan `load` doorgegeven. Bij succes wordt `render(result)` aangeroepen; deze kan een opruimfunctie retourneren. Geef `failed(button, host)` mee als een aangepaste herlaadknop vereist is. `target` specificeert het element dat de bezettingsstatus aangeeft.

Roep `lazyDialog(card, load, render, failed?)` aan in de render-callback van [Box](../Box/); het dialoogvenster wordt direct gefocust en krijgt `aria-busy` toegewezen. Geef de geretourneerde opruimfunctie aan het dialoogvenster, zodat de aanvraag bij het sluiten geannuleerd kan worden.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
