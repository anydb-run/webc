# ಸಮಗ್ರ ಜಾಲ ಹಾಗೂ ಇಂಟರ್ಫೇಸ್ ಸಂಯೋಜನೆ

`@i18n.site/icode/hix/net.js` ಆಧಾರಿತ ಹಗುರಾದ ಸಮಗ್ರ ಸಂಯೋಜನೆ ಮತ್ತು ಅನುರ್ಜನೆ ಸಹಾಯಕ ಮೋಡ್ಯೂಲ್; `globalThis.fetch` ಅನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.

- `netConf(opt_li)`: `[ಕೀ ದೃಶ್ಛ, ಮೌಲ್ಯ]` ಟ್ಯುಪಲ್ ಪಟ್ಟಿಯ ಮೂಲಕ ಸಮಗ್ರ API ಪ್ರಾತಿದ್ವರ್ತ, ಪರಿವಹನ ಸ್ತರ, ಕ್ಯಾಪ್ಚಾ ಪ್ರಕ್ರೇತಕ ಮತ್ತು ದೋಷ ಕಾಲಿಕ್ ಪಿಸಿಗಳನ್ನು ಸಂಯೋಜಿಸುತ್ತದೆ
- `apiUrl(path)`: ಸಾಪೇಕ್ಷ ಮಾರ್ಗವನ್ನು ಸಮಗ್ರ `NET_API` (`CONF[NET_BASE]`) ಪ್ರಾತಿದ್ವರ್ತದೊಂದಿಗೆ ಸೇರಿಸುತ್ತದೆ; ಪೂರ್ಣ ವಿಳಾಸವನ್ನು ಅದೇ ರೂಪದಲ್ಲಿ ವಾಪಸ್ ಮಾಡುತ್ತದೆ
- `fReq` / `fTxt` / `fJson` / `fBin`: ಅಸಾಮಾನ್ಯವಾಗಿ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಒಳಗೊಂಡು ಪ್ರಸ್ತುತ `@webc.site/i18n` ಭಾಷೆ ಶೀರ್ಷಿಕೆ `accept-language` ಯನ್ನು ಸ್ವಯಂಸಂಚಾಲಿತವಾಗಿ ಸೇರಿಸುತ್ತದೆ; ಜಾಲ ಅಥವಾ ಯಶಸ್ವಿ ಅಲ್ಲದ ಸ್ಥಿತಿಯು ಸ್ವಯಂಸಂಚಾಲಿತವಾಗಿ `NET_ON_ERR` ಅನ್ನು ಪ್ರೇರೇಪಿಸುತ್ತದೆ
- `fRaw(url, init)`: `apiUrl` ಜೋಡಣೆ ಮಾಡಿ, ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು `accept-language` ಒಳಗೊಂಡು `[status, Uint8Array]` ವಾಪಸ್ ಮಾಡುತ್ತದೆ; ಸ್ಥಿತಿ ಕೋಡ್‌ಗಳನ್ನು ಸ್ವಯಂ ವಿಭಜಿಸಬೇಕಾದ ದ್ವಿಮಾನ ಪರಸ್ಪರ ಕ್ರಿಯಾ ಘಟಕಗಳಿಗೆ ಅನುಕೂಲ
- `optPick(opt_li, key)`: `[[ಕೀ, ಮೌಲ್ಯ], ...]` ಪಟ್ಟಿಯಲ್ಲಿ ಕೊನೆಯ ಬರಹದ ಪ್ರಾಧಾನದ ಕ್ರಮದಲ್ಲಿ ಸಂಯೋಜನೆ ವಸ್ತುಗಳನ್ನು ಓದುತ್ತದೆ

## ಸಂಯೋಜನೆ ವಸ್ತು ದೃಶ್ಛಗಳು

- `NET_API`: ಪ್ರಮುಖ API ಪ್ರಾತಿದ್ವರ್ತ; `set(NET_BASE, val)` ನಲ್ಲಿ ಬರೆಯಲಾಗುತ್ತದೆ
- `NET_FETCH`: ಸ್ವಚ್ಛಂದ ಪರಿವಹನ ಫಲನ `(url, init) => Promise<Response>`; `null` ನೀಡಿದರೆ ಮೂಲ `fetch` ಮರುಸ್ಥಾಪಿಸಲಾಗುತ್ತದೆ
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` ಗೆ ನೋಂದಾಯಿಸಲಾದ ಕ್ಯಾಪ್ಚಾ ಪ್ರಕ್ರೇತಕ ಫಲನ
- `NET_ON_ERR`: ಸಮಗ್ರ ದೋಷ ಕಾಲಿಕ್ ಪಿಸಿ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// ಸಮಗ್ರ ಇಂಟರ್ಫೇಸ್ ಪ್ರಾತಿದ್ವರ್ತ, ಕ್ಯಾಪ್ಚಾ ಪೆಂಪ್-ಅಪ್ ಮತ್ತು ದೋಷ ಸೂಚನೆಗಳನ್ನು ಸಂಯೋಜಿಸಿ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
