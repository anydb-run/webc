# Captcha de selecție binară pe mai multe runde

Componentă de captcha de selecție bazată pe un protocol de cadre binare cu zero dependențe, care suportă comutarea în timp real între mai multe limbi, generarea de configurații și adresele interfețelor de generare/verificare, iar validarea clicurilor este realizată integral de backend.

- Montare: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returnează funcția de dezinstalare
- Fereastră pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validează într-o fereastră pop-up sticlată și returnează tokenul de acces binar `Uint8Array` primit de la backend
- Modulul de decodare a protocolului se află în directorul `js/`, returnează un tablou de poziții, cu alocare zero de obiecte dinamice

## Parametri

- `dom`: nodul container de montare
- `create_url`: adresa interfeței `GET` pentru obținerea cadrului de provocare binar (obligatoriu)
- `verify_url`: adresa interfeței `POST` pentru trimiterea coordonatelor de clic binare (obligatoriu)
- `browser_id`: identificatorul de legare a browserului `string | Uint8Array` (obligatoriu, fără generare implicită)
- `fetch_bin`: solicitantul binar (obligatoriu), cu semnătura `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback la validare reușită, primește tokenul de acces `Uint8Array` returnat de backend
