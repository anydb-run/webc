# @webc.site/rx

Een lichtgewicht, reactieve primitievenbibliotheek voor functionele componenten, gebaseerd op array-returns in plaats van klasse-instanties.

Biedt een veranderlijke statuscontainer `val`, afgeleide waarden uit meerdere bronnen `calc` en binding voor neveneffecten `bind`. Het geheel beslaat slechts 30 regels en heeft geen externe afhankelijkheden.

## Gebruik

Demonstratie afkomstig van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Maak een reactieve waarde [leesfunctie, schrijffunctie, abonneerfunctie] en een afgeleide berekeningswaarde
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// De bronstatus bijwerken, wat automatisch afgeleide herberekeningen en binding-callbacks triggert
countSet(3)

// Verwijder side-effect bindings en afgeleide listeners
unBind()
stopCalc()
```

## Interface

### val

`val(init)` maakt een statuscontainer en retourneert een tupel `[get, set, sub]`:

- `get()`: leest de huidige statuswaarde
- `set(next)`: vergelijkt met `Object.is` om duplicaten te voorkomen; bij een wijziging worden alle abonnees geïnformeerd en wordt de nieuwe waarde geretourneerd
- `sub(fn)`: registreert een wijzigingscallback `fn(cur)` en retourneert een functie om het abonnement te annuleren `() => boolean`

### calc

`calc(dep_li, fn)` leidt een alleen-lezende reactieve waarde af op basis van een array met afhankelijkheidsbronnen en retourneert een tupel `[get, stop, sub]`:

- `dep_li`: een lijst met afhankelijke statussen, waarbij elk item een reactieve bron is in het formaat `[get, ..., sub]`
- `fn(...values)`: een pure functie die de huidige waarden van alle afhankelijkheden ontvangt en het afgeleide resultaat berekent
- `stop()`: annuleert in één keer het abonnement op alle upstream-afhankelijkheden; kan worden aangeroepen bij het verwijderen van de component

### bind

`bind(src, fn)` roept `fn(src[0]())` onmiddellijk één keer aan met de huidige waarde en abonneert zich vervolgens op latere wijzigingen.

Retourneert een functie om het abonnement te annuleren, die direct kan worden gecombineerd met het opschoningsproces van `unmount()` van de component.
