# Sömlösa mattglas-kort och listor

Halvtransparenta länkar/åtgärdskort med glasliknande textur samt adaptiva rutnätslistor. Vid hovring visas en tunn pil till höger och aktiverat läge markeras.

## Viktiga punkter för anslutning

Anropa `Card(dom)` för att montera komponenten. När `init(item_li, index?)` används för att visa vanliga länkar sköter webbläsaren omdirigeringen. Om `onPick(item, index)` skickas med växlar klicket först till den markerade posten och skickar sedan den ursprungliga posten och indexet till callback-funktionen; applikationen hanterar navigeringen. Använd `setActive(-1)` för att ta bort markeringen och anropa `unmount()` när du lämnar sidan.

## Användningsexempel

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponent för enkel kopiering', '/Copy']], 0)
```

## Parametrar och export

- `Card(dom, onPick?)` returnerar `[init, setActive, unmount]`. Varje post har formatet `[name, brief, href?]`. När index utelämnas i `init` behålls en fortfarande giltig vald position.
- Namngiven export `cardOne(dom, name, brief, href, onTap)`: Monterar ett enskilt kort och returnerar `unmount()`
- `.Card > .Name` använder horisontell flexlayout och tillåter radbrytning, vilket underlättar för att visa statusetiketter sida vid sida bredvid titeln
- `.Card.Draft`: utkastvariant som använder en streckad tunn bärnstensfärgad ram och en ljus varm glasbakgrund, avsedd att i utvecklingsläge skilja opublicerade poster åt
