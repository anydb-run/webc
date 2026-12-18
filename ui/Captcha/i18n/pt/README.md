# Captcha de seleção binária em múltiplas rodadas

Componente de verificação por clique baseado no protocolo de codificação binária `@i18n.site/icode`, com obtenção de desafios via `POST /captcha`, recarga no local em caso de falha, alternância multilíngue em tempo real e fila serial FIFO de pop-ups, compatível com o middleware de verificação no servidor do framework `hix` e com a verificação ativa `reqCap`.

- Montagem: `Captcha(dom, onSubmit, opt_li?)` retorna uma função de desmontagem. Obtém o quadro de `Challenge` por meio de uma requisição `POST` a `CAP_PATH` (padrão `/captcha`); após a conclusão do clique, codifica `(Seed, Vec<(u16, u16)>)` e chama `onSubmit(frame, signal)`: se retornar um `Uint8Array`, recarrega o desafio no local; se retornar `false`, obtém novamente o desafio; se retornar `true` ou `undefined`, entra no estado de conclusão e aciona `CAP_DONE`.
- Pop-up: `captchaOpen(onSubmit, opt_li?)` executa a verificação em um pop-up de vidro e repassa `onSubmit`; ao concluir, retorna `true`; se o pop-up for fechado ou a operação for interrompida por `CAP_SIGNAL` externo, retorna `undefined`.
- Integração: `captchaSolver(opt_li?)` retorna `[handler, abort]`, um processador FIFO serial de pop-ups; `captchaSolve` é a instância padrão e pode ser passada diretamente como `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Quando várias requisições de verificação são acionadas simultaneamente, os pop-ups são exibidos um a um, em ordem de chegada; se uma chamada aguardando na fila for interrompida por `AbortSignal`, ela é encerrada imediatamente sem afetar o pop-up em andamento; interromper a chamada ativa ou fechar o pop-up faz o sistema passar para o próximo item aguardando na fila.
- Codificação e decodificação: `js/codec.js` reutiliza `@i18n.site/icode` e exporta `challengeDecode` e `clickEncode`; as coordenadas são passadas diretamente como um array de números.

## Constantes de opção (`[[chave, valor], ...]`)

- `CAP_PATH`: caminho ou endereço `POST` para obter o quadro de desafio, padrão `/captcha`.
- `CAP_CHALLENGE`: `Uint8Array` opcional com o quadro de desafio binário pré-carregado; se a análise falhar, retorna automaticamente para `CAP_PATH`.
- `CAP_DOM`: nó opcional do contêiner onde o pop-up será montado.
- `CAP_SIGNAL`: `AbortSignal` opcional que, ao ser acionado, fecha o pop-up e cancela as requisições em andamento.
- `CAP_DONE`: callback opcional de conclusão, acionado após a exibição do estado de sucesso.
- `SOLVER_FN` / `SOLVER_ABORT`: constantes de índice da tupla retornada por `captchaSolver()`.
