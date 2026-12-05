# @webc.site/rx

Biblioteca lleugera de primitives reactives orientada a components funcionals, basada en el retorn d'arrays en lloc d'instàncies de classe.

Ofereix un contenidor d'estat mutable `val`, valors derivats de múltiples fonts `calc` i vinculació d'efectes secundaris `bind`; el paquet complet fa només 30 línies i no té dependències externes.

## Ús

Exemple extret de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Crea un valor reactiu [funció de lectura, funció d'escriptura, funció de subscripció] i un valor calculat derivat
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Actualitza l'estat d'origen; es desencadenen automàticament el recàlcul dels derivats i els callbacks vinculats
countSet(3)

// Neteja la vinculació d'efectes secundaris i les subscripcions dels derivats
unBind()
stopCalc()
```

## Interfície

### val

`val(init)` crea un contenidor d'estat i retorna la tripleta `[get, set, sub]`:

- `get()`: Llegeix el valor actual de l'estat
- `set(next)`: Compara mitjançant `Object.is` per evitar duplicats; quan el valor canvia, notifica tots els subscriptors i retorna el nou valor
- `sub(fn)`: Registra un callback de canvi `fn(cur)` i retorna una funció per cancel·lar la subscripció `() => boolean`

### calc

`calc(dep_li, fn)` deriva un valor reactiu de només lectura a partir d'un array de fonts dependents i retorna la tripleta `[get, stop, sub]`:

- `dep_li`: Llista d'estats dependents; cada element és una font reactiva en format `[get, ..., sub]`
- `fn(...values)`: Funció pura que rep els valors actuals de cada dependència i calcula el resultat derivat
- `stop()`: Cancel·la d'una vegada totes les subscripcions a les dependències ascendents; es pot cridar en desmuntar el component

### bind

`bind(src, fn)` crida immediatament una vegada `fn(src[0]())` amb el valor actual i, tot seguit, se subscriu als canvis posteriors.

Retorna una funció per cancel·lar la subscripció, que es pot combinar directament amb el procés de neteja `unmount()` del component.
