# Lättviktsbehållare för virtuella överlagrade rullningslister

Dölj den inbyggda rullningslisten och rita flytande dragreglage på både den horisontella och vertikala axeln.

## Viktiga punkter för anslutning

Reservera först en rullningsbar höjd eller bredd för värdkomponenten, och fäst sedan underinnehållet vid den returnerade `inner`. Anropa `sync()` för att uppdatera rullningslisten efter asynkron infogning eller borttagning av innehåll, eller när innehåll byter från dolt till synligt. Vid avmontering, rensa först underinnehållet och anropa sedan `unmount()`.

## Exempel på användning

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar och returvärden

- `dom`: Den yttre värdnoden med fast höjd eller bredd
- `axis`: Rullningsriktning, `'v'` (vertikal) eller `'h'` (horisontell)
- `cls` är ett extra klassnamn för styling. Vertikala listor med varierande höjd, såsom rullgardinsmenyer, kan använda `Scroll(container, 'v', 'Fit')` och ställa in `max-height` på rullningskomponentens rotnod `.Scroll.V.Fit`. När innehållet är litet anpassas höjden efter innehållet; när övre gränsen överskrids reserveras utrymme för rullningslisten automatiskt.
- Returnerar `[inner, sync, unmount]`: innehållsbehållare, funktion för storleksberäkning och destruktionsfunktion
- När du behöver lyssna på rullning, positionering eller återställning, använd den namngivna exporten `scrollView(inner)` för att få den faktiska rullningsnoden.
