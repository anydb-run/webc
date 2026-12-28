# Kleine kop voor de blauwe ring-sectie

Een lichtgewicht sectiekop met een `#0071e3` blauwe holle ringmarkering, die ondersteuning biedt voor het koppelen van extra slots voor bedieningselementen aan de rechterkant.

## Belangrijke punten voor integratie

Alleen `O(dom, title)` doorgeven is voldoende om een subsectietitel te genereren. Wilt u aan de rechterkant bedieningsknoppen plaatsen, dan levert u `rightRender(extra)` in en geeft u de functie voor het loskoppelen van gebeurtenissen als retourwaarde aan het titelcomponent voor opruiming. `setTitle(text)` behoudt de inhoud aan de rechterkant bij het bijwerken van de titel.

## Gebruiksvoorbeeld

```js
const [setTitle, unmount] = O(section_el, 'Componentdocumentatie')
```

## Parameters en retourwaarden

- `dom`: hostnode voor het mounten
- `title`: titeltekst
- `rightRender(extra)`: optionele renderfunctie voor het rechterslot, kan een opschoningsfunctie retourneren
- Retourneert `[setTitle, unmount]`: een functie om de titel bij te werken en een opschoningsfunctie voor het unmounten
