# Flerstegs binär klickvalsverifiering

En klickvalsverifieringskomponent baserad på ett nollberoende binärt ramprotokoll. Stöder realtidsväxling mellan språk samt konfiguration av genererings- och verifieringsgränssnittsadresser. Klickverifieringen sköts helt i backend.

- Montering: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returnerar en avmonteringsfunktion
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifierar i en glaspopup och returnerar backendens binära åtkomsttoken `Uint8Array`
- Protokollavkodningsmodulen finns i mappen `js/` och returnerar en positionsarray, med noll dynamisk objekttilldelning

## Parametrar

- `dom`: Monteringsnod
- `create_url`: `GET`-gränssnittsadress för att hämta den binära utmaningsramen (obligatorisk)
- `verify_url`: `POST`-gränssnittsadress för att skicka in binära klickkoordinater (obligatorisk)
- `browser_id`: Webbläsarbindningsidentifierare `string | Uint8Array` (obligatorisk, genereras inte som standard)
- `fetch_bin`: Binär anropare (obligatorisk), med signaturen `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Callback vid lyckad verifiering, tar emot backendens binära åtkomsttoken `Uint8Array`
