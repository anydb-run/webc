# Rond matglas terugknopje

Een rond matglas terugknopje met dezelfde specificaties als de globale toolknoppen, met ondersteuning voor linknavigatie en aangepaste klik-callbacks.

## Gebruiksvoorbeeld

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan gekoppeld wordt
- `href`: het adres van de navigatielink, standaard `'/'`; bij een lege string wordt er een klikbare knop gerenderd
- `onTap(e)`: optionele klik-callback
- Retourwaarde: `unmount()`, een opruimfunctie die het node verwijdert en event- en taalabonnementen opheft
