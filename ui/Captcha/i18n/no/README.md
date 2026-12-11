# Binær klikkvalidering i flere runder

En klikkvalideringskomponent basert på et binært rammeprotokoll uten avhengigheter, som støtter sanntidsskifting mellom flere språk og konfigurasjon av genererings- og valideringsgrensesnittadresser. Klikkvalideringen overlates fullstendig til serveren.

- Montering: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returnerer en avmonteringsfunksjon
- Pop-up-vindu: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validerer i et glasspop-up-vindu og leverer tilbake den binære tilgangstokenen `Uint8Array` fra serveren
- Protokollavkodingsmodulen ligger i `js/`-katalogen, returnerer en posisjonsarray og foretar ingen dynamiske objekttildelinger

## Parametere

- `dom`: Container-noden for montering
- `create_url`: `GET`-grensesnittadressen for å hente den binære utfordringsrammen (obligatorisk)
- `verify_url`: `POST`-grensesnittadressen for å sende inn de binære klikkkoordinatene (obligatorisk)
- `browser_id`: Identifikator for nettleserbinding `string | Uint8Array` (obligatorisk, ingen standardgenerering)
- `fetch_bin`: Binær forespørselsleverandør (obligatorisk), signaturen er `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Tilbakemeldingsfunksjon ved vellykket validering, mottar tilgangstokenen `Uint8Array` fra serveren
