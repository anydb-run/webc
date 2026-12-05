# @webc.site/rx

Ett lättviktigt reaktivt primitivbibliotek för funktionella komponenter, baserat på arrayreturer istället för klassinstanser.

Tillhandahåller en behållare för muterbart tillstånd `val`, härledda värden från flera källor `calc` samt bindning av sidoeffekter `bind` – allt i endast 30 rader utan externa beroenden.

## Användning

Demo från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Skapa responsiva värden [läsfunktion, skrivfunktion, prenumerationsfunktion] och härledda beräknade värden
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Uppdatera källstatus, vilket automatiskt utlöser omberäkning av härledda värden och anrop av bindningscallback-funktioner
countSet(3)

// Rensa sidoeffektsbindningar och härledda lyssnare
unBind()
stopCalc()
```

## Gränssnitt

### val

`val(init)` skapar en tillståndsbehållare och returnerar en trippel `[get, set, sub]`:

- `get()`：Läser det aktuella statusvärdet
- `set(next)`：Använder `Object.is` för att jämföra och ta bort dubbletter; vid värdeändring meddelas alla prenumeranter och ett nytt värde returneras
- `sub(fn)` registrerar en ändringscallback `fn(cur)` och returnerar en avprenumerationsfunktion `() => boolean`

### calc

`calc(dep_li, fn)` härleder ett skrivskyddat reaktivt värde från en array med beroendekällor och returnerar en trippel `[get, stop, sub]`:

- `dep_li`: Lista över beroendestatusar, där varje element är en reaktiv källa i formatet `[get, ..., sub]`
- `fn(...values)`: en ren funktion som tar emot de aktuella värdena för varje beroende och beräknar ett härlett resultat
- `stop()`: Avbryter prenumerationen från alla uppströmsberoenden på en gång. Kan anropas när komponenten avlägsnas.

### bind

`bind(src, fn)` anropar omedelbart `fn(src[0]())` en gång med det aktuella värdet och prenumererar därefter på efterföljande ändringar.

Returnerar en funktion för att avbryta prenumerationen, som kombineras direkt med komponentens `unmount()`-rensning.
