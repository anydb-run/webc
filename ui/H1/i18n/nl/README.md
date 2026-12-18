# Gecentreerde gegraveerde gradiënt-titelkop

Beoogd voor een gecentreerde combinatie van hoofdtitel en ondertitel bovenaan de pagina, waarbij met `background-clip: text` en een Crisp-binnenschaduw een heldere, gegraveerde textuur wordt bereikt.

## Gebruiksvoorbeeld

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistische cross-platform componentenbibliotheek')
```

## Parameters en retourwaarde

- `dom`: het hostnode waarop wordt gemount
- `title`: tekst van de hoofdtitel
- `brief`: tekst van de subtitel
- Retourneert `[setTitle, setBrief, unmount]`: functies voor het bijwerken van de titel, het bijwerken van de introductie en het opschonen bij unmount
