# Ligte virtuele oorlaag-rolbalkhouer

Versteek die oorspronklike rolbalk en teken zweef- en sleepskuifknoppies op albei asse.

## Voorbeeldgebruik

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en teruggawes

- `dom`: Buiteste gasheerknooppunt met vaste hoogte of breedte
- `axis`: Rolrigting, `'v'` (vertikaal) of `'h'` (horisontaal)
- Voeg ’n stylklasnaam by
- Gee `[inner, sync, unmount]` terug: inhoudhouer, grootte-herberekeningsfunksie en vernietigingsfunksie
