# Globale Netzwerk- und Schnittstellenkonfiguration

Leichtgewichtiges Modul für globale Konfiguration und Anfragesupport, basierend auf `@i18n.site/icode/hix/net.js`, ohne `globalThis.fetch` zu modifizieren.

- `netConf(opt_li)`: Konfiguriert globale API-Präfixe, Transportschicht, CAPTCHA-Verarbeiter und Fehler-Callbacks anhand einer `[Schlüsselkonstante, Wert]`-Tupelliste.
- `apiUrl(path)`: Hängt relative Pfade an das globale `NET_API`-Präfix (`CONF[NET_BASE]`) an; absolute Adressen werden unverändert zurückgegeben.
- `fReq` / `fTxt` / `fJson` / `fBin`: Senden standardmäßig Anmeldeinformationen und fügen automatisch den aktuellen `@webc.site/i18n`-Sprachheader `accept-language` hinzu; bei Netzwerkfehlern oder nicht erfolgreichen Zuständen wird `NET_ON_ERR` automatisch ausgelöst.
- `fRaw(url, init)`: Hängt `apiUrl` an, sendet Anmeldeinformationen und `accept-language` und gibt `[status, Uint8Array]` zurück – für binäre Interaktionskomponenten, die Statuscodes selbst auswerten müssen.
- `optPick(opt_li, key)`: Liest Konfigurationseinstellungen aus einer `[[Schlüssel, Wert], ...]`-Liste aus, wobei spätere Einträge frühere überschreiben.

## Konstanten für Konfigurationseinstellungen

- `NET_API`: Primäres API-Präfix; wird mit `set(NET_BASE, val)` gesetzt.
- `NET_FETCH`: Benutzerdefinierte Transportfunktion `(url, init) => Promise<Response>`; bei Übergeben von `null` wird der native `fetch`-Mechanismus wiederhergestellt.
- `NET_ON_CAPTCHA`: CAPTCHA-Verarbeitungsfunktion, die mit `set(ON_CAPTCHA, fn)` registriert wird.
- `NET_ON_ERR`: Globaler Fehler-Callback `(url_label, err_or_status) => void`.

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Globales API-Präfix, CAPTCHA-Pop-up und Fehlermeldungen konfigurieren
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
