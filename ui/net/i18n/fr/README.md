# Configuration réseau et d'interface globale

Module léger de configuration globale et d'outils de requête basé sur `@i18n.site/icode/hix/net.js`, sans modifier `globalThis.fetch`.

- `netConf(opt_li)` : configure le préfixe API global, la couche de transport, le gestionnaire de CAPTCHA et le rappel d'erreur selon une liste de tuples `[constante-clé, valeur]`
- `apiUrl(path)` : concatène le chemin relatif au préfixe global `NET_API` (`CONF[NET_BASE]`) et renvoie tel quel les adresses absolues
- `fReq` / `fTxt` / `fJson` / `fBin` : envoient par défaut les identifiants et incluent automatiquement l'en-tête de langue actuel de `@webc.site/i18n` (`accept-language`) ; déclenchent automatiquement `NET_ON_ERR` en cas d'échec réseau ou de statut non réussi
- `fRaw(url, init)` : concatène via `apiUrl`, transmet les identifiants et `accept-language`, puis renvoie `[status, Uint8Array]` pour les composants d'interaction binaire nécessitant une gestion manuelle des codes de statut
- `optPick(opt_li, key)` : lit un élément de configuration depuis une liste `[[clé, valeur], ...]` en respectant l'ordre de surécriture

## Constantes des éléments de configuration

- `NET_API` : préfixe API principal, à définir via `set(NET_BASE, val)`
- `NET_FETCH` : fonction de transport personnalisée `(url, init) => Promise<Response>` ; passer `null` pour revenir au `fetch` natif
- `NET_ON_CAPTCHA` : fonction de gestion du CAPTCHA enregistrée via `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR` : rappel d'erreur global `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configurer le préfixe d'interface global, la fenêtre contextuelle de CAPTCHA et les messages d'erreur
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
