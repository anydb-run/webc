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

- `hook(replay = false)`：Cria um barramento de assinatura modular baseado em `Set` `[on, emit]`；quando `replay` é ativado, os assinantes subsequentes recebem imediatamente os parâmetros do último disparo
- `val(init)`: cria um valor reativo e retorna `[get, set, sub]`; se o valor não mudar, as notificações são automaticamente puladas via `Object.is`
- `calc(dep_li, fn)`: deriva um valor de cálculo com base em uma lista de sinais de dependência, retornando `[get, unmount, sub]`
- `bind(src, fn)`: executa o callback imediatamente uma vez e assina as mudanças, retornando a função de cancelamento da assinatura
