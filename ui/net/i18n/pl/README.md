# Globalna konfiguracja sieci i interfejsów

Lekki moduł globalnej konfiguracji i narzędzi do żądań oparty na `@i18n.site/icode/hix/net.js`, bez modyfikacji `globalThis.fetch`.

- `netConf(opt_li)`: Konfiguruje globalny prefiks API, warstwę transportową, obsługę kodów weryfikacyjnych i handler błędów na podstawie listy krotek `[stała_klucza, wartość]`
- `apiUrl(path)`: Dołącza ścieżkę względną do globalnego prefiksu `NET_API` (`CONF[NET_BASE]`), adresy bezwzględne zwraca bez zmian
- `fReq` / `fTxt` / `fJson` / `fBin`: Domyślnie przesyłają dane uwierzytelniające i automatycznie dołączają nagłówek `accept-language` z bieżącego `@webc.site/i18n`; błąd sieciowy lub niepowodzenie automatycznie wyzwalają `NET_ON_ERR`
- `fRaw(url, init)`: Łączy `apiUrl`, przesyła dane uwierzytelniające i `accept-language`, zwracając `[status, Uint8Array]` do komponentów binarnych wymagających własnej obsługi kodów statusu
- `optPick(opt_li, key)`: Odczytuje element konfiguracyjny z listy `[[klucz, wartość], ...]` zgodnie z kolejnością nadpisywania

## Stałe konfiguracyjne

- `NET_API`: Główny prefiks API, ustawiany za pomocą `set(NET_BASE, val)`
- `NET_FETCH`: Własna funkcja transportowa `(url, init) => Promise<Response>`. Podanie `null` przywraca domyślny `fetch`
- `NET_ON_CAPTCHA`: Funkcja obsługi kodu weryfikacyjnego rejestrowana za pomocą `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Globalny handler błędów `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfiguracja globalnego prefiksu interfejsu, wyskakującego okna z kodem weryfikacyjnym i komunikatów o błędach
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
