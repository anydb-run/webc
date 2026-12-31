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

## Naar behoefte monteren in bestaande inhoud

`lazyCached(host, un_li, [load, peek], render)` wordt samen met [preload](../preload/) gebruikt. Bij een bestaande cache wordt gesynchroniseerd gerenderd; bij de eerste laad wordt voortgang weergegeven in een tijdelijke node. Na een laadfout wordt de laadfunctie opnieuw aangeroepen bij het klikken op opnieuw proberen. Plaats de opruimfunctie van de subweergave in dezelfde `un_li`, zodat die bij het verlaten van de pagina wordt vrijgegeven. Als synchroon lezen van de cache niet nodig is, kun je rechtstreeks `lazySlot(host, un_li, load, render)` gebruiken.

## Parallel laden

`lazyGroup(host, un_li, load_li, render)` roept alle laadfuncties tegelijk aan en deelt één laadindicator. Zodra alle resultaten binnen zijn, ontvangt `render` de resultatenarray in de oorspronkelijke volgorde. Als alle laadfuncties synchroon retourneren, wordt direct gerenderd. Als een onderdeel mislukt, kan de hele groep opnieuw worden geprobeerd. In combinatie met [loadCached](../preload/) kunnen reeds geslaagde resultaten worden hergebruikt. Na het verwijderen worden late resultaten genegeerd.

`lazyCached` en `lazySlot` hebben als laatste optionele parameter `progress` die standaard op `true` staat. Voor aanvullende inhoud die de hoofdoperatie niet beïnvloedt, kunt u `false` meegeven om de laadindicator weg te laten; bij een mislukking wordt de herlaadknop nog steeds weergegeven.
