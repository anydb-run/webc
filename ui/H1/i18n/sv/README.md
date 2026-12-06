# Centrerad titelrubrik med metallisk gradient

En kombination av en stor, centrerad rubrik och en undertitel för sidans överkant, med en subtil metallisk gradient och en lätt typsnittsvikt för en minimalistisk layout.

## Användningsexempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistiskt gränsöverskridande komponentbibliotek')
```

## Parametrar och returvärden

- `dom`: Värdnod där komponenten monteras
- `title`: Huvudrubrikens text
- `brief`: Undertitelns text
- Returnerar `[setTitle, setBrief, unmount]`: funktioner för rubrikuppdatering, undertiteluppdatering samt avmontering och städning
