# Configurações globais de rede e interface

Módulo leve de configuração global e ferramentas de requisição baseado em `@i18n.site/icode/hix/net.js`, sem modificar `globalThis.fetch`.

- `netConf(opt_li)`: configura o prefixo global da API, a camada de transporte, o processador de captcha e o callback de erro a partir de uma lista de tuplas `[constante-chave, valor]`
- `apiUrl(path)`: concatena o caminho relativo ao prefixo global `NET_API` (`CONF[NET_BASE]`); endereços absolutos são retornados inalterados
- `fReq` / `fTxt` / `fJson` / `fBin`: por padrão, enviam credenciais e incluem automaticamente o cabeçalho de idioma atual do `@webc.site/i18n`, `accept-language`; falhas de rede ou estados não bem-sucedidos acionam automaticamente `NET_ON_ERR`
- `fRaw(url, init)`: concatena com `apiUrl`, envia credenciais e `accept-language`, e retorna `[status, Uint8Array]` para componentes de interação binária que precisam tratar códigos de status por conta própria
- `optPick(opt_li, key)`: lê um item de configuração a partir de uma lista `[[chave, valor], ...]`, na ordem de sobreposição por última escrita

## Constantes de configuração

- `NET_API`: prefixo principal da API; defina com `set(NET_BASE, val)`
- `NET_FETCH`: função de transporte personalizada `(url, init) => Promise<Response>`; passe `null` para reverter ao `fetch` nativo
- `NET_ON_CAPTCHA`: função de tratamento de captcha registrada com `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: callback global de erro `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configura o prefixo global da interface, o pop-up de captcha e as mensagens de erro
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
