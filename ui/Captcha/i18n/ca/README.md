# Captcha de selecció binària multironda

Component de captcha de selecció basat en un protocol de trames binàries sense dependències, compatible amb el canvi multilingüe en temps real i la configuració de les adreces d'interfície de generació i verificació; la validació dels clics es gestiona íntegrament al backend.

- Enllaç: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` retorna una funció de desmuntatge.
- Finestra emergent: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` valida dins d'una finestra emergent de vidre i retorna el testimoni de pas binari `Uint8Array` retornat pel backend.
- El mòdul de descodificació del protocol es troba al directori `js/`, retorna una matriu de posicions i no fa cap assignació dinàmica d'objectes.

## Paràmetres

- `dom`: node del contenidor on enllaçar.
- `create_url`: adreça de la interfície `GET` per obtenir la trama de repte binària (obligatori).
- `verify_url`: adreça de la interfície `POST` per enviar les coordenades de clic binàries (obligatori).
- `browser_id`: identificador d'associació del navegador `string | Uint8Array` (obligatori, no se'n genera cap per defecte).
- `fetch_bin`: sol·licitador binari (obligatori), amb la signatura `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`.
- `onPass`: callback d'èxit de la verificació, rep el testimoni de pas `Uint8Array` retornat pel backend.
