# Centrerat präglat rubrikskalle med gradient

En kombination av en stor, centrerad huvudrubrik och undertitel för sidans överkant, som med `background-clip: text` och en inre Crisp-skugga skapar en tydlig graverad textur.

## Användningsexempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistiskt gränsöverskridande komponentbibliotek')
```

## Parametrar och returvärden

- `dom`: Värdnod där komponenten monteras
- `title`: Huvudrubrikens text
- `brief`: Undertitelns text
- Returnerar `[setTitle, setBrief, unmount]`: funktioner för rubrikuppdatering, undertiteluppdatering samt avmontering och städning
