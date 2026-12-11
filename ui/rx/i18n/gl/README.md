# Contedor de valores reactivo minimalista e subscricións derivadas

Contedor de sinais reactivos de funcións puras e sen dependencias, que proporciona contedores de estado, cálculos derivados e vinculación de efectos secundarios.

## Exemplos de uso

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfaces exportadas

- `hook(replay = false)`：Crea un bus de subscrición modular baseado en `Set` `[on, emit]`; cando se activa `replay`, os subscritores posteriores reciben de inmediato os parámetros da última activación
- `val(init)`: Crea un valor reactivo e devolve `[get, set, sub]`; se o valor non cambia, omítese automaticamente a notificación mediante `Object.is`
- `calc(dep_li, fn)`: Deriva un valor a partir dunha lista de sinais de dependencia e devolve `[get, unmount, sub]`
- `bind(src, fn)`: Executa a función de retorno unha vez de inmediato e subscríbese aos cambios; devolve a función para cancelar a subscrición
