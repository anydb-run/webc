# Lichte virtuele overlappende scrollbarcontainer

Verberg de native scrollbar en teken op zowel de horizontale als verticale as zwevende, sleepbare schuifregelaars.

## Belangrijke integratiepunten

Geef de host eerst een scrollbare hoogte of breedte, en koppel de subinhoud daarna aan de geretourneerde `inner`. Roep `sync()` aan om de scrollbalk te updaten na asynchrone invoeging of verwijdering van inhoud, of nadat inhoud van verborgen naar zichtbaar is veranderd. Ruim bij het verwijderen eerst de subinhoud op en roep vervolgens `unmount()` aan.

## Gebruiksvoorbeeld

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en retourwaarden

- `dom`: buitenste hostknoop met vaste hoogte of breedte
- `axis`: scrollrichting, `'v'` (verticaal) of `'h'` (horizontaal)
- `cls` is een extra stijlklassenaam. Voor verticale lijsten met een onbepaalde hoogte, zoals een vervolgkeuzelijst, gebruikt u `Scroll(container, 'v', 'Fit')` en stelt u `max-height` in op het rootknooppunt `.Scroll.V.Fit` van het scrollcomponent. Krimp de hoogte bij weinig inhoud mee met de inhoud; overschrijdt de inhoud de bovengrens, dan wordt automatisch ruimte gereserveerd voor de scrollbalk.
- Geeft `[inner, sync, unmount]` terug: de inhoudscontainer, de functie voor het opnieuw berekenen van de afmetingen en de vernietigingsfunctie
- Wanneer u scrollen, positioneren of resetten wilt bijhouden, gebruikt u de genaamde export `scrollView(inner)` om het daadwerkelijke scrollknooppunt te verkrijgen.
