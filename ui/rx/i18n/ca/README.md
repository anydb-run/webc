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

- `hook(replay = false)` retorna `[on, emit]`. Quan la mateixa funció de retrocrida se subscriciona de nou, només es registra una vegada. En activar `replay`, els nous subscriptors reben immediatament els paràmetres de l'última activació
- `val(init)`: crea un valor reactiu i retorna `[get, set, sub]`; si el valor no canvia, omet automàticament les notificacions mitjançant `Object.is`
- `calc(dep_li, fn)`: deriva un valor a partir d'una llista de senyals de dependència i retorna `[get, unmount, sub]`
- `bind(src, fn)`: executa immediatament el callback una vegada i se subscriu als canvis; retorna una funció per cancel·lar la subscripció

## Registre i cancel·lació de retrocrida opcional

`setter(apply)` crea una funció de registre per a una opció o per a un conjunt de retrocrides que es substitueixen conjuntament, per exemple `let onError` i `const setOnError = setter((fn) => (onError = fn))`. Cridar `setOnError(fn)` retorna la funció de cancel·lació d'aquest registre. En establir de nou la mateixa funció, la funció de cancel·lació antiga tampoc no elimina el registre nou. `setOnError(null)` esborra la retrocrida. En registres amb múltiples paràmetres, `apply` rep tots els paràmetres en l'ordre original i, en cancel·lar, s'esborra el conjunt sencer.

## Opcions per a crides úniques

`optionsNew(define, defaults)` crea unes opcions independents per a cada crida. `define(update)` retorna un conjunt de mètodes de configuració anomenats; `update` actualitza la instància actual i la retorna. Vegeu [Renderització de Markdown](https://webc.site/zh/ui/markdown) per a exemples d'ús.

## Difusió entre pestanyes

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utilitza el `BroadcastChannel` nat del navegador. `post(data)` envia missatges a altres instàncies del mateix canal i del mateix origen. Aquesta instància no rep els missatges que ella mateixa envia. `on(fn)` retorna una funció per desvincular-se, i `close()` tanca el canal.
