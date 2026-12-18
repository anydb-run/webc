# Globalaus tinklo ir sąsajos konfigūravimas

Remiantis `@i18n.site/icode/hix/net.js` sukurtas lengvas globalios konfigūracijos ir užklausų įrankių modulis, nedarantis pakeitimų `globalThis.fetch`.

- `netConf(opt_li)`: pagal `[raktas, vertė]` elementų sąrašą konfigūruoja globalų API priešdėlį, perdavimo sluoksnį, CAPTCHA apdorotuvą ir klaidos atgalinį skambučį
- `apiUrl(path)`: prie globalaus `NET_API` (`CONF[NET_BASE]`) priešdėlio prijungia santykinį kelią; absoliučius adresus grąžina nepakeistus
- `fReq` / `fTxt` / `fJson` / `fBin`: pagal nutylėjimą siunčia autentifikavimo duomenis ir automatiškai prideda dabartinę `@webc.site/i18n` kalbos antraštę `accept-language`; tinklo klaida arba nesėkminga būsena automatiškai suaktyvina `NET_ON_ERR`
- `fRaw(url, init)`: sujungia `apiUrl`, siunčia autentifikavimo duomenis ir `accept-language`, grąžina `[status, Uint8Array]` – skirta dvejetainio sąveikos komponentams, kuriems reikia patiems atskirti būsenos kodus
- `optPick(opt_li, key)`: iš `[[raktas, vertė], ...]` sąrašo perskaito konfigūracijos elementą pagal vėlesniųrašymo persidengimo tvarką

## Konfigūracijos elementų konstantos

- `NET_API`: pagrindinis API priešdėlis, užrašomas per `set(NET_BASE, val)`
- `NET_FETCH`: pasirinktinė perdavimo funkcija `(url, init) => Promise<Response>`; nurodžius `null` atkuriama standartinė `fetch`
- `NET_ON_CAPTCHA`: CAPTCHA apdorojimo funkcija, registruojama per `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: globalus klaidos atgalinis skambutis `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigūruojamas globalus sąsajos priešdėlis, CAPTCHA iššokantis langas ir klaidos pranešimai
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
