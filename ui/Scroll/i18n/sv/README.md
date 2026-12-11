# Lättviktsbehållare för virtuella överlagrade rullningslister

Dölj den inbyggda rullningslisten och rita flytande dragreglage på både den horisontella och vertikala axeln.

## Exempel på användning

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar och returvärden

- `dom`: Den yttre värdnoden med fast höjd eller bredd
- `axis`: Rullningsriktning, `'v'` (vertikal) eller `'h'` (horisontell)
- `cls`: Ytterligare stilklass
- Returnerar `[inner, sync, unmount]`: innehållsbehållare, funktion för storleksberäkning och destruktionsfunktion
