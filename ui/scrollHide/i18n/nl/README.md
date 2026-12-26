# Verberg bij naar beneden scrollen, toon bij naar boven scrollen

Luistert naar de scrollrichting van de container en activeert, met een debounce-drempel, het inklappen of uitklappen van de navigatiebalk of zwevende werkbalk.

## Belangrijke integratiepunten

De verplichte parameters zijn de scrollbare container en `onChange(hidden, floated)`. `offset` bepaalt de positie waarop het zweven begint, en `delta` bepaalt hoeveel er gescrold moet worden voordat de zichtbaarheid verandert. De callback wordt alleen aangeroepen wanneer de status verandert; bij het verlaten van de pagina roep je de geretourneerde unbind-functie aan.

## Gebruiksvoorbeeld

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameters en retourwaarden

- `scroll_view`: het element waarvan de scrollactie wordt gemonitord
- `onChange(hide)`: callback bij statuswijziging; `true` wordt doorgegeven bij verbergen (naar beneden scrollen), `false` bij tonen (naar boven scrollen)
- `offset = 48`: de bovenste veiligheidsdrempel; de balk blijft zichtbaar zolang de scrollafstand deze waarde niet overschrijdt
- `delta = 6`: de drempel voor de debounce-stap; filtert kleine trillingen om frequent flakkeren te voorkomen
- Retourneert de opruimfunctie `unmount()`, die wordt gebruikt om de scrollmonitoring los te koppelen
