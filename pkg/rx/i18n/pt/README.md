# @webc.site/rx

Biblioteca leve de primitivos reativos para componentes funcionais, baseada em retorno de arrays em vez de instâncias de classe.

Fornece o contêiner de estado mutável `val`, o valor derivado multi-fonte `calc` e o vínculo de efeito colateral `bind`; o pacote inteiro tem apenas 30 linhas e não possui dependências externas.

## Uso

Demonstração em [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Cria valor reativo [função de leitura, função de escrita, função de assinatura] e valor derivado computado
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Atualiza o estado-fonte, aciona automaticamente a recomputação derivada e os callbacks de vínculo
countSet(3)

// Limpa vínculos de efeito colateral e listeners de valores derivados
unBind()
stopCalc()
```

## Interface

### val

`val(init)` cria um contêiner de estado e retorna a tripla `[get, set, sub]`:

- `get()`: lê o valor atual do estado
- `set(next)`: deduplica por comparação via `Object.is`; notifica todos os assinantes quando o valor muda e retorna o novo valor
- `sub(fn)`: registra o callback de mudança `fn(cur)`, retorna a função de cancelamento de assinatura `() => boolean`

### calc

`calc(dep_li, fn)` deriva um valor reativo somente leitura a partir de um array de fontes de dependência, retorna a tripla `[get, stop, sub]`:

- `dep_li`: lista de estados de dependência, cada item sendo uma fonte reativa no formato `[get, ..., sub]`
- `fn(...values)`: função pura que recebe os valores atuais de cada dependência e calcula o resultado derivado
- `stop()`: cancela de uma vez as assinaturas em todas as dependências a montante, pode ser chamado na desmontagem do componente

### bind

`bind(src, fn)` chama imediatamente `fn(src[0]())` uma vez com o valor atual, em seguida assina mudanças subsequentes.

Retorna a função de cancelamento de assinatura, diretamente combinável com o fluxo de limpeza `unmount()` do componente.
