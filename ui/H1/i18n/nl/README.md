# Gecentreerde gegraveerde gradiënt-titelkop

Beoogd voor een gecentreerde combinatie van hoofdtitel en ondertitel bovenaan de pagina, waarbij met `background-clip: text` en een Crisp-binnenschaduw een heldere, gegraveerde textuur wordt bereikt.

## Belangrijke punten voor integratie

Roep na het mounten `init(title, brief?)` aan om de titel en ondertitel synchroon in te stellen. Als de tweede parameter wordt weggelaten, wordt de ondertitel gewist. Behoud het oorspronkelijke knooppunt bij het wisselen van taal en roep `unmount()` aan wanneer de pagina wordt vernietigd.

## Gebruiksvoorbeeld

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimale cross-platform componentenbibliotheek')
```

## Parameters en retourwaarde

- `dom`: het hostnode waarop wordt gemount
- `title`: tekst van de hoofdtitel
- `brief`: tekst van de subtitel
- Geeft `[init, unmount]` terug, gebruikt voor het bijwerken van de inhoud en het verwijderen van de component.
