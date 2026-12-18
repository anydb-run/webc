# Configuración global da rede e das interfaces

Módulo lixeiro de configuración global e ferramentas de solicitudes baseado en `@i18n.site/icode/hix/net.js`, sen modificar `globalThis.fetch`.

- `netConf(opt_li)`: configura o prefixo global da API, a capa de transporte, o xestor de captchas e a devolución de chamada de erros mediante unha lista de tuplas `[constante_de_clave, valor]`
- `apiUrl(path)`: engade a ruta relativa ao prefixo global `NET_API` (`CONF[NET_BASE]`); os enderezos absolutos devólvense sen cambios
- `fReq` / `fTxt` / `fJson` / `fBin`: inclúen as credenciais por defecto e engaden automaticamente a cabeceira de idioma `accept-language` co idioma actual de `@webc.site/i18n`; os erros de rede ou os estados non exitosos activan automaticamente `NET_ON_ERR`
- `fRaw(url, init)`: resolve o enderezo con `apiUrl`, inclúe as credenciais e `accept-language`, e devolve `[status, Uint8Array]` para os compoñentes de interacción binaria que precisen distinguir por si mesmos os códigos de estado
- `optPick(opt_li, key)`: le unha opción de configuración dunha lista `[[clave, valor], ...]`, de modo que os valores escritos despois sobrescriben os anteriores

## Constantes das opcións de configuración

- `NET_API`: prefixo principal da API; establécese con `set(NET_BASE, val)`
- `NET_FETCH`: función de transporte personalizada `(url, init) => Promise<Response>`; se se pasa `null`, restablécese o `fetch` nativo
- `NET_ON_CAPTCHA`: función xestora de captchas que se rexistra con `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: devolución de chamada global de erros `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configura o prefixo global das interfaces, a xanela emerxente de captcha e as mensaxes de erro
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
