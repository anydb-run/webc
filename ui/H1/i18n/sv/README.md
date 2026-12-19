# Centrerat präglat rubrikskalle med gradient

En kombination av en stor, centrerad huvudrubrik och undertitel för sidans överkant, som med `background-clip: text` och en inre Crisp-skugga skapar en tydlig graverad textur.

## Viktiga punkter för anslutning

Efter montering anropas `init(title, brief?)` för att synkront sätta titel och undertitel. När den andra parametern utelämnas rensas undertiteln. Vid språkbyte behålls den ursprungliga noden, och vid förstöring av sidan anropas `unmount()`.

## Användningsexempel

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalt komponentbibliotek för flera plattformar')
```

## Parametrar och returvärden

- `dom`: Värdnod där komponenten monteras
- `title`: Huvudrubrikens text
- `brief`: Undertitelns text
- Returnerar `[init, unmount]`, som används för att uppdatera innehåll och avmontera komponenten
