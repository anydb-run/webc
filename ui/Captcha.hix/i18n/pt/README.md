# Integrar verificação de CAPTCHA às requisições hix

O backend em Rust do [hix](https://crates.io/crates/hix) usa [hix_captcha](https://crates.io/crates/hix_captcha) para processar requisições de CAPTCHA e [captcha_verify](https://crates.io/crates/captcha_verify) para gerar e validar os desafios. No frontend, execute `webc add Captcha.hix`; isso instala simultaneamente o componente de CAPTCHA e as dependências de rede.

## Demonstração local

No diretório `demo` do repositório Hix, execute `./build.sh` e, em seguida, `PORT=18762 ./target/debug/hix_demo`. A demonstração interativa desta página obtém desafios reais via `POST /captcha` e exibe as dimensões da imagem do desafio e o tamanho em WebP. Após clicar em todos os pontos, chame `todo.verify`, cuja verificação é feita em Rust. Se a resposta estiver incorreta, um novo desafio é recebido e os dados da tarefa pendente permanecem inalterados.

Se quiser apenas experimentar no navegador, abra a demonstração offline do [Captcha](https://webc.site/zh/ui/Captcha).

## Configurações padrão do site

Após executar `webc add api`, chame [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` já está associado à janela pop-up de CAPTCHA. Ele se limita a configurar a função de obtenção do desafio; a resposta é devolvida pelo adaptador à RPC original.

As requisições que exigem verificação são enfileiradas em ordem. A janela pop-up e o componente de CAPTCHA são abertos somente quando chegar a vez da requisição atual, exibindo `Load` durante o processo. Após o cancelamento da requisição ou a remoção do registro do site, o CAPTCHA já invalidado não será montado.

## Ativar CAPTCHA separadamente

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalizar obtenção de desafio

Edite `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registra a função de obtenção do desafio e retorna uma função de desvinculação. A função padrão `load(signal)` recebe um `AbortSignal` e retorna um `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Seleção por fluxo de luz

Por padrão, cada desafio tem uma única rodada. O componente encaminha diretamente ao navegador o WebP animado retornado pelo servidor, exibindo três ícones de dica em sequência. Após o usuário clicar em todos os pontos, o adaptador codifica o identificador do desafio e as coordenadas da imagem original como resposta e tenta novamente a chamada atual. Ao trocar de desafio, são liberados os endereços temporários da animação e das imagens de dica anteriores.

## Resultados de obtenção e envio do desafio

- O corpo da resposta de `POST /captcha` é o desafio binário do hix. O adaptador o decodifica como `[seed, round_li, width, height]` e o entrega ao [Captcha](https://webc.site/zh/ui/Captcha). Em caso de falha da requisição, um erro é lançado.
- `send(answer)` reenvia a RPC original com a resposta codificada. Se encontrar o CAPTCHA novamente, retorna os bytes do desafio; um array de bytes vazio indica que é preciso obter um novo desafio. O retorno de `true` indica que o fluxo de CAPTCHA terminou, e o resultado de negócio ou erro da RPC original continua sendo recebido pelo chamador original.
- Quando uma requisição normal ou de streaming recebe `STATE_CAPTCHA` no primeiro quadro, a janela pop-up é aberta automaticamente. Se já houver um desafio, ele é exibido diretamente; apenas quando não houver desafio ou ao clicar em atualizar é enviada a requisição `POST https://api.example.com/v1/captcha`.
- O cliente reenvia isoladamente a chamada original, escrevendo a resposta em `extra_li` no corpo da requisição, com o tipo `EXTRA_CAPTCHA_ANSWER`. A resposta é usada diretamente em formato binário, mantendo as demais extensões inalteradas. Em caso de resposta incorreta, um novo desafio é exibido na mesma janela pop-up. Quando a verificação deve ocorrer antes de enviar a requisição de negócio, chame `reqCap` ou `streamCap`.
- Múltiplas requisições abrem a janela pop-up em sequência, e cada uma envia a sua resposta. Ao fechar a janela pop-up, a requisição correspondente termina com `AbortError`. Antes de trocar de site, chame `unset()` para fechar a janela pop-up, cancelar a fila e remover a configuração.
