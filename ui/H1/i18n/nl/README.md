# Gecentreerde titelkop met metalen gradiënt

Een gecentreerde combinatie van hoofd- en subtitel voor de bovenkant van een pagina, met een verfijnde metalen gradiënt en een lichte typografie voor de korte introductie.

## Gebruiksvoorbeeld

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistische cross-platform componentenbibliotheek')
```

## Parameters en retourwaarde

- `dom`: het hostnode waarop wordt gemount
- `title`: tekst van de hoofdtitel
- `brief`: tekst van de subtitel
- Retourneert `[setTitle, setBrief, unmount]`: functies voor het bijwerken van de titel, het bijwerken van de introductie en het opschonen bij unmount
