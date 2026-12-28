# Rond matglas terugknopje

Een rond matglas terugknopje met dezelfde specificaties als de globale toolknoppen, met ondersteuning voor linknavigatie en aangepaste klik-callbacks.

## Belangrijke integratiepunten

Bij het linken geef je alleen `Back(dom, href)` mee. Bij integratie met de router geef je daarnaast `onTap(event)` mee; het component bloqueert de standaard link-navigatie en de callback bepaalt de bestemming. Voor een pure knop gebruik je een leeg adres. Bij het verwijderen van de navigatie roep je de geretourneerde ontmount-functie aan.

## Gebruiksvoorbeeld

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan gekoppeld wordt
- `href`: het adres van de navigatielink, standaard `'/'`; bij een lege string wordt er een klikbare knop gerenderd
- `onTap(e)`: optionele klik-callback
- Retourwaarde: `unmount()`, een opruimfunctie die het node verwijdert en event- en taalabonnementen opheft
