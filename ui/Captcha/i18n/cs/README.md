# Vícekolový binární captcha s výběrem bodů

Komponenta captcha s výběrem bodů založená na binárním frameovém protokolu bez závislostí, podporující reálné přepínání jazyků, generování konfigurací a ověřování adres rozhraní; ověření kliknutí probíhá výhradně na backendu.

- Připojení: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` vrací funkci pro odpojení
- Vyskakovací okno: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` ověřuje v proskleném vyskakovacím okně a vrací binární průchodový token `Uint8Array` vrácený backendem
- Modul pro dekódování protokolu se nachází v adresáři `js/`, vrací pole souřadnic, bez dynamické alokace objektů

## Parametry

- `dom`: Uzel kontejneru pro připojení
- `create_url`: Adresa `GET` rozhraní pro získání binárního výzvového frame (povinné)
- `verify_url`: Adresa `POST` rozhraní pro odeslání binárních souřadnic kliknutí (povinné)
- `browser_id`: Identifikátor propojení s prohlížečem `string | Uint8Array` (povinné, bez výchozího generování)
- `fetch_bin`: Binární vyžadávač (povinné), signatura `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Zpětné volání po úspěšném ověření, přijímá průchodový token `Uint8Array` vrácený backendem
