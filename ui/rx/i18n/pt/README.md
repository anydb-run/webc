# Contêiner minimalista de valores reativos e assinaturas derivadas

Contêiner de sinais reativos em funções puras, sem dependências, que oferece contêiner de estado, cálculo derivado e vinculação de efeitos colaterais.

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

- `hook(replay = false)` retorna `[on, emit]`. Quando o mesmo callback é inscrito repetidamente, ele é registrado apenas uma vez. Com `replay` ativado, novos inscritos recebem imediatamente os parâmetros do último disparo
- `val(init)`: cria um valor reativo e retorna `[get, set, sub]`; se o valor não mudar, as notificações são automaticamente puladas via `Object.is`
- `calc(dep_li, fn)`: deriva um valor de cálculo com base em uma lista de sinais de dependência, retornando `[get, unmount, sub]`
- `bind(src, fn)`: executa o callback imediatamente uma vez e assina as mudanças, retornando a função de cancelamento da assinatura

## Registro e desregistro de callbacks opcionais

`setter(apply)` cria uma função de registro para uma opção ou um conjunto de callbacks a serem substituídos em conjunto, por exemplo, `let onError` e `const setOnError = setter((fn) => (onError = fn))`. Chamar `setOnError(fn)` retorna a função de desregistro correspondente a esse registro. Se a mesma função for definida novamente, a função de desregistro anterior não impede o novo registro. `setOnError(null)` limpa o callback. Em registros com múltiplos parâmetros, `apply` recebe todos os parâmetros na ordem original e, no desregistro, todo o conjunto é limpo.

## Opções para chamadas únicas

`optionsNew(define, defaults)` cria opções independentes para cada chamada. `define(update)` retorna um conjunto de métodos de configuração nomeados, em que `update` atualiza a instância atual e a retorna. Veja [Renderização Markdown](https://webc.site/zh/ui/markdown) para exemplos de uso.

## Transmissão entre abas

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utiliza o `BroadcastChannel` nativo do navegador. `post(data)` envia mensagens para outras instâncias no mesmo canal com o mesmo nome e origem. Esta instância não recebe as mensagens que ela mesma envia. `on(fn)` retorna uma função para desvincular o ouvinte, e `close()` fecha o canal.
