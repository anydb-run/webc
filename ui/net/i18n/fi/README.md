# Yhteinen verkko- ja rajapintakonfiguraatio

Kevyt globaali konfiguraatio- ja pyyntötyökalumoduuli perustuen `@i18n.site/icode/hix/net.js`:ään, ei muuta `globalThis.fetch`:iä.

- `netConf(opt_li)`: Määrittää globaalin API-etuliitteen, siirroksetason, captcha-käsittelijän ja virhepalautuksen `[avainsana_vakio, arvo]`-tupelistana
- `apiUrl(path)`: Liittää suhteellisen polun globaaliin `NET_API`- (`CONF[NET_BASE]`) etuliitteeseen; absoluuttinen osoite palautetaan muuttumattomana
- `fReq` / `fTxt` / `fJson` / `fBin`: Oletuksena mukana todennustiedot ja automaattisesti lisätty nykyinen `@webc.site/i18n`-kielipää `accept-language`; verkkovirhe tai epäonnistunut tila laukaisee automaattisesti `NET_ON_ERR`:in
- `fRaw(url, init)`: Liittää `apiUrl`:n, mukana todennustiedot ja `accept-language`; palauttaa `[status, Uint8Array]` binäärisille vuorovaikutuskomponenteille, jotka erottavat tilakoodit itse
- `optPick(opt_li, key)`: Lukee konfiguraatioerän `[[avain, arvo], ...]`-listasta niin, että myöhemmät kirjoitukset ohittavat aikaisemmat

## Konfiguraatioerän vakiot

- `NET_API`: Pää-API-etuliite, kirjoitetaan `set(NET_BASE, val)`:lla
- `NET_FETCH`: Mukautettu siirtofunkto `(url, init) => Promise<Response>`; `null` palauttaa natiivin `fetch`:in
- `NET_ON_CAPTCHA`: Captcha-käsittelijäfunktio, rekisteröidään kutsulla `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Globaali virhepalautus `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Määritetään globaali rajapintaprefiksi, captcha-ponnahdusikkuna ja virheilmoitus
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
