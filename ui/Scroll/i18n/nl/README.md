# Lichte virtuele overlappende scrollbarcontainer

Verberg de native scrollbar en teken op zowel de horizontale als verticale as zwevende, sleepbare schuifregelaars.

## Gebruiksvoorbeeld

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en retourwaarden

- `dom`: buitenste hostknoop met vaste hoogte of breedte
- `axis`: scrollrichting, `'v'` (verticaal) of `'h'` (horizontaal)
- `cls`: extra stijlklassenamen
- Geeft `[inner, sync, unmount]` terug: de inhoudscontainer, de functie voor het opnieuw berekenen van de afmetingen en de vernietigingsfunctie
