# Contenidor de valors reactius minimalista amb subscripcions derivades

Contenidor de senyals reactius de funcions pures sense dependències, que ofereix contenidors d'estat, càlculs derivats i vinculació d'efectes secundaris.

## Exemples d'ús

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfícies exportades

- `hook(replay = false)`：crea un bus de subscripció modular basat en `Set` amb `[on, emit]`；quan s'activa `replay`, els subscriptors posteriors reben immediatament els paràmetres de l'últim desencadenament
- `val(init)`: crea un valor reactiu i retorna `[get, set, sub]`; si el valor no canvia, omet automàticament les notificacions mitjançant `Object.is`
- `calc(dep_li, fn)`: deriva un valor a partir d'una llista de senyals de dependència i retorna `[get, unmount, sub]`
- `bind(src, fn)`: executa immediatament el callback una vegada i se subscriu als canvis; retorna una funció per cancel·lar la subscripció
