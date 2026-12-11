# Daudzkārtu binārā klikšķu izvēles CAPTCHA

Klikšķu izvēles CAPTCHA komponents, balstīts uz binārā kadrēšanas protokolu bez atkarībām, atbalsta vairāku valodu reāllaika pārslēgšanu, konfigurācijas ģenerēšanu un validācijas saskarnes adresi; klikšķu validācija tiek pilnībā nodota backendam.

- Montāža: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` atgriež demontažas funkciju
- Uzlecošais logs: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validē stikla uzlecošajā logā un atgriež backenda atgriezto bināro piekļuves žetonu `Uint8Array`
- Protokola dekodēšanas modulis atrodas `js/` direktorijā; atgriež pozīciju masīvu, bez dinamiskas objektu allokācijas

## Parametri

- `dom`: montāžas konteinera mezgls
- `create_url`: `GET` saskarnes adrese binārā izaicinājuma kadrē iegūšanai (obligāts)
- `verify_url`: `POST` saskarnes adrese bināro klikšķu koordinātu nosūtīšanai (obligāts)
- `browser_id`: pārlūkprogrammas piesaistes identifikators `string | Uint8Array` (obligāts, bez noklusējuma ģenerēšanas)
- `fetch_bin`: binārais pieprasītājs (obligāts), paraksts: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: veiksmīgas validācijas atgriezeniskais izsaukums, kas saņem backenda atgriezto piekļuves žetonu `Uint8Array`
