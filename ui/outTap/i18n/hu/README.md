# Az elemeken kívüli kattintások figyelése

Figyeli az oldal kattintási eseményeit; ha a kattintás célpontja nem a megadott gyökércsomóponton belül van, aktiválja a visszahívást. Alkalmazható úszó ablakok, lenyíló menük bezárására.

## Beépítési főpontok

Adja át a védeni kívánt gyökér csomópontot és a `fn(event)` függvényt. A gyökér csomópontban és annak alcsomópontjaiban történő kattintások figyelmen kívül maradnak. A réteg bezárásakor hívja meg a visszaadott leválasztó függvényt, az újranyitáskor pedig kösse újra hozzá, hogy az már elrejtett réteg ne reagáljon tovább a kattintásokra.

## Használati példa

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paraméterek és visszatérési érték

- `root`: határt meghatározó tartálycsomópont, a belső kattintások nem aktiválják a visszahívást
- `fn(event)`: a külső területen történő kattintás aktiválta visszahívási függvény
- Visszatérít egy tisztítófüggvényt, amellyel eltávolítható a globális kattintásfigyelés
