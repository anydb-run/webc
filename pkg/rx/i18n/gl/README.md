# @webc.site/rx

Biblioteca de primitivas reactivas lixeira para compoñentes funcionais, baseada na devolución por arreglos en lugar de instancias de clases.

Ofrece contedores de estado mutable `val`, valores derivados de múltiplas fontes `calc` e ligazóns de efectos secundarios `bind`; o paquete completo son só 30 liñas e sen dependencias externas.

## Uso

Demostración tomada de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Crea un valor reactivo [función de lectura, función de escritura, función de subscripción] e valores de cálculo derivados
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Actualiza o estado da fonte, dispara automaticamente o recálculo derivado e as chamadas de volta de ligazón
countSet(3)

// Limpa as ligazóns de efectos secundarios e as monitorizacións derivadas
unBind()
stopCalc()
```

## Interface

### val

`val(init)` crea un contedor de estado e devolve a terna `[get, set, sub]`:

- `get()`: le o valor actual do estado
- `set(next)`: deduplica mediante comparación con `Object.is`; cando o valor cambia, notifica a todos os suscriptores e devolve o novo valor
- `sub(fn)`: rexistra a chamada de volta de cambio `fn(cur)` e devolve a función de anulación de suscripción `() => boolean`

### calc

`calc(dep_li, fn)` deriva un valor reactivo de só lectura a partir dun conxunto de fontes de dependencias e devolve a terna `[get, stop, sub]`:

- `dep_li`: lista de estados de dependencias; cada elemento é unha fonte reactiva no formato `[get, ..., sub]`
- `fn(...values)`: función pura que recibe os valores actuais de cada dependencia e calcula o resultado derivado
- `stop()`: anula dunha so vez a suscripción a todas as dependencias a montante; pode chamarse no desmontaxe do compoñente

### bind

`bind(src, fn)` chama inmediatamente unha soa vez `fn(src[0]())` co valor actual e, a continuación, suscríbese aos cambios posteriores.

Devolve a función de anulación de suscripción, que se pode combinar directamente co fluxo de limpeza de `unmount()` do compoñente.
