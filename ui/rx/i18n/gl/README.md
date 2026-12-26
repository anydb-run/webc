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

- `hook(replay = false)` devolve `[on, emit]`. Cando se subscribe repetidamente á mesma función de retroalimentación, só se rexistra unha vez. Ao activar `replay`, os novos subscritores reciben de inmediato os parámetros da última activación.
- `val(init)`: Crea un valor reactivo e devolve `[get, set, sub]`; se o valor non cambia, omítese automaticamente a notificación mediante `Object.is`
- `calc(dep_li, fn)`: Deriva un valor a partir dunha lista de sinais de dependencia e devolve `[get, unmount, sub]`
- `bind(src, fn)`: Executa a función de retorno unha vez de inmediato e subscríbese aos cambios; devolve a función para cancelar a subscrición

## Rexistro e cancelamento de retroalimentacións opcionais

`setter(apply)` crea unha función de rexistro para unha opción ou un conxunto de retroalimentacións que se substitúen xuntas; por exemplo, `let onError` e `const setOnError = setter((fn) => (onError = fn))`. Chamar a `setOnError(fn)` devolve a función de cancelamento deste rexistro. Se se establece repetidamente a mesma función, a función de cancelamento anterior non elimina o novo rexistro. `setOnError(null)` limpa a retroalimentación. Nos rexistros con varios parámetros, `apply` recíbeos todos na orde orixinal e, ao cancelar, limpa o conxunto completo.

## Opcións para chamadas únicas

`optionsNew(define, defaults)` crea opcións independentes para cada chamada. `define(update)` devolve un conxunto de métodos de configuración con nome; `update` actualiza a instancia corrente e devólvea. O uso está descrito en [renderización de Markdown](https://webc.site/zh/ui/markdown).

## Difusión entre pestanas

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utiliza o `BroadcastChannel` nativo do navegador. `post(data)` envía mensaxes a outras instancias do mesmo canal e orixe. Esta instancia non recibe as mensaxes que ela mesma envía. `on(fn)` devolve unha función para desvincular, e `close()` pecha o canal.
