# Captcha de seleção binária em múltiplas rodadas

Componente de captcha de seleção baseado em protocolo de quadros binários sem dependências, com suporte a troca multilíngue em tempo real, geração de configurações e endereços de interface de verificação; a validação de cliques é totalmente processada pelo backend.

- Montagem: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` retorna a função de desmontagem
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` valida em um popup de vidro e converte o token de acesso binário retornado pelo backend em `Uint8Array`
- Módulo de decodificação de protocolo localizado no diretório `js/`, retorna um array de posições, sem alocação dinâmica de objetos

## Parâmetros

- `dom`: nó do contêiner de montagem
- `create_url`: endereço da interface `GET` para obter o quadro de desafio binário (obrigatório)
- `verify_url`: endereço da interface `POST` para enviar as coordenadas de clique binárias (obrigatório)
- `browser_id`: identificador de vinculação do navegador `string | Uint8Array` (obrigatório, sem geração padrão)
- `fetch_bin`: solicitador binário (obrigatório), assinatura `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback de sucesso da validação, recebe o token de acesso retornado pelo backend como `Uint8Array`
