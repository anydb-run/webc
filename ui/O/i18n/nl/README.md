# Kleine kop voor de blauwe ring-sectie

Een lichtgewicht sectiekop met een `#0071e3` blauwe holle ringmarkering, die ondersteuning biedt voor het koppelen van extra slots voor bedieningselementen aan de rechterkant.

## Gebruiksvoorbeeld

```js
const [setTitle, unmount] = O(section_el, 'Componentdocumentatie')
```

## Parameters en retourwaarden

- `dom`: hostnode voor het mounten
- `title`: titeltekst
- `rightRender(extra)`: optionele renderfunctie voor het rechterslot, kan een opschoningsfunctie retourneren
- Retourneert `[setTitle, unmount]`: een functie om de titel bij te werken en een opschoningsfunctie voor het unmounten
