# Többrondas bináris kattintós captcha

Null függőséggel rendelkező, bináris keretprotokolon alapuló kattintós captcha komponens, amely a többnyelvű valódi idejű váltást és a generálási, valamint ellenőrzési API-címek konfigurálását támogatja; a kattintás ellenőrzését teljes mértékben a backend végzi.

- Csatlakoztatás: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` – eltávolítási függvényt ad vissza
- Modalszelep: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` üveges modalszelepen keresztül végez ellenőrzést, és a backend által visszaadott bináris átjáró tokent adja vissza `Uint8Array` formában
- A protokoldekódoló modul a `js/` könyvtárban található; pozíciókat tartalmazó tömböt ad vissza, nulla dinamikus objektumallokációval

## Paraméterek

- `dom`: csatlakoztatási konténer csomópont
- `create_url`: a bináris kihívó keret lekéréséhez szükséges `GET` API-cím (kötelező)
- `verify_url`: a bináris kattintási koordináták beküldéséhez szükséges `POST` API-cím (kötelező)
- `browser_id`: böngésző-illeszkedés azonosítója `string | Uint8Array` (kötelező, nincs alapértelmezett generálás)
- `fetch_bin`: bináris kérés (kötelező), aláírása: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: sikeres ellenőrzés utáni visszahívás, amely a backend által visszaadott átjáró tokent fogad `Uint8Array` formában
