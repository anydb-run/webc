# Barra de mensagem leve empilhada（suporte a estados normal e de erro）

Exibe barras flutuantes de mensagem empilhadas no canto superior direito da tela, que podem ser fechadas manualmente ou desaparecer automaticamente. Compatível com Web e Lynx.

## Exemplo de uso

```js
import { toast, toastErr } from './Toast/_.js'

toast('Alterações salvas', 3)
toastErr('Falha na requisição de rede')
```

## Parâmetros e exportações

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: exibe a barra de mensagem e retorna a função `close()` para fechá-la; quando `timeout_s = 0`, não fecha automaticamente
- `toastErr(msg_or_render, timeout_s = 5, dom)`: exibe a barra de mensagem com estilo de erro em vermelho
- A exportação padrão é a mesma de `toast`
