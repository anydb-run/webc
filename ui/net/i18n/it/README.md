# Configurazione globale di rete e interfacce

Modulo leggero per configurazione globale e utility di richieste, basato su `@i18n.site/icode/hix/net.js`; non modifica `globalThis.fetch`.

- `netConf(opt_li)`: configura il prefisso API globale, lo strato di trasporto, il gestore CAPTCHA e il callback di errore tramite una lista di tuple `[costante-chiave, valore]`
- `apiUrl(path)`: concatena il percorso relativo al prefisso globale `NET_API` (`CONF[NET_BASE]`); restituisce invariato l'indirizzo assoluto
- `fReq` / `fTxt` / `fJson` / `fBin`: per impostazione predefinita includono le credenziali e aggiungono automaticamente l'intestazione `accept-language` della lingua corrente di `@webc.site/i18n`; in caso di errore di rete o stato non positivo, attivano automaticamente `NET_ON_ERR`
- `fRaw(url, init)`: concatena `apiUrl`, include le credenziali e l'intestazione `accept-language` e restituisce `[status, Uint8Array]`, per componenti di interazione binaria che necessitano di gestire autonomamente i codici di stato
- `optPick(opt_li, key)`: legge un elemento di configurazione da una lista `[[chiave, valore], ...]` con precedenza all'ultima scrittura

## Costanti delle voci di configurazione

- `NET_API`: prefisso principale delle API; impostare tramite `set(NET_BASE, val)`
- `NET_FETCH`: funzione di trasporto personalizzata `(url, init) => Promise<Response>`; passando `null` si ripristina il `fetch` nativo
- `NET_ON_CAPTCHA`: funzione di gestione CAPTCHA registrata tramite `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: callback di errore globale `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configura il prefisso globale delle API, il popup CAPTCHA e i messaggi di errore
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
