# Ligte virtuele oorlaag-rolbalkhouer

Versteek die oorspronklike rolbalk en teken zweef- en sleepskuifknoppies op albei asse.

## Toegangspunte

Reserveer eers 'n rolbare hoogte of breedte vir die gashere, en koppel dan die subinhoud aan die teruggegee `inner`. Roep `sync()` aan om die rolbalk by te werk nadat inhoud asinkronies ingevoeg of verwyder is, of nadat dit van versteek na sigbaar verander het. Maak subinhoud eers skoon, en roep dan `unmount()` aan om te ontkoppel.

## Voorbeeldgebruik

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en teruggawes

- `dom`: Buiteste gasheerknooppunt met vaste hoogte of breedte
- `axis`: Rolrigting, `'v'` (vertikaal) of `'h'` (horisontaal)
- `cls` is 'n bykomende stylklassenaam. Vir vertikale lysse met onbepaalde hoogte, soos uittreklyste, kan jy `Scroll(container, 'v', 'Fit')` gebruik en `max-height` op die rolkomponent se wortelknooppunt `.Scroll.V.Fit` stel. Wanneer daar min inhoud is, trek die hoogte in met die inhoud; wanneer dit die boonste limiet oorskry, word outomaties ruimte vir die rolbalk gelaat.
- Gee `[inner, sync, unmount]` terug: inhoudhouer, grootte-herberekeningsfunksie en vernietigingsfunksie
- Wanneer jy rolbeweging, posisionering of herstel moet dophou, gebruik die benoemde uitvoer `scrollView(inner)` om die werklike rolknooppunt te verkry.
