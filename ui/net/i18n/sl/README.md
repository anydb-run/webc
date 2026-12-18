# Globalne omrežne in vmesniške nastavitve

Lahek modul za globalne nastavitve in zahteve, ki temelji na `@i18n.site/icode/hix/net.js`, ne spreminja pa `globalThis.fetch`.

- `netConf(opt_li)`: z seznamom tuplejev `[konstanta ključa, vrednost]` nastavi globalno predpono API-ja, prenosni sloj, procesor kode CAPTCHA in povratni klic za napake
- `apiUrl(path)`: relativno pot združi z globalno predpono `NET_API` (`CONF[NET_BASE]`), absolutne naslove pa vrne nespremenjene
- `fReq` / `fTxt` / `fJson` / `fBin`: privzeto pošiljajo poverilnice in samodejno vključujejo trenutno jezikovno glavo `accept-language` iz `@webc.site/i18n`; ob omrežni ali neuspešni stanji samodejno sprožijo `NET_ON_ERR`
- `fRaw(url, init)`: združi `apiUrl`, pošlje poverilnice in glavo `accept-language` ter vrne `[status, Uint8Array]` za komponente za binarno interakcijo, ki si morajo same razlikovati kode stanja
- `optPick(opt_li, key)`: iz seznama `[[ključ, vrednost], ...]` prebere nastavitev po vrstnem redu prepisovanja

## Konstante nastavitev

- `NET_API`: glavna predpona API-ja; piše se v `set(NET_BASE, val)`
- `NET_FETCH`: uporabniška prenosna funkcija `(url, init) => Promise<Response>`; prenos `null` obnovi izvorni `fetch`
- `NET_ON_CAPTCHA`: funkcija za obdelavo kode CAPTCHA, ki se registrira z `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: globalni povratni klic za napake `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Nastavi globalno predpono vmesnika, pojavnico kode CAPTCHA in opozorila o napakah
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
