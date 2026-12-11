# Fleirrundes binær klikk-CAPTCHA

Ein komponent for klikk-CAPTCHA basert på ein avhengigsfri binær rammeprotokoll, med støtte for realtids språkbytte, konfigurasjonsgenerering og valideringsgrensesnittadresse. Klikkvalidering vert heilt delegert til bakenda.

- Montering: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returnerer ei avinstalleringsfunksjon
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validerer i ein glaspopup og gjev tilbake den binære tilgangstokenen `Uint8Array` frå bakenda
- Protokollavkodingsmodulen ligg i `js/`-katalogen, returnerer ein posisjonsarray, ingen dynamisk objekttildeling

## Parametrar

- `dom`: monteringskontainerenode
- `create_url`: `GET`-grensesnittadresse for henting av binære utfordringsrammar (påkravd)
- `verify_url`: `POST`-grensesnittadresse for innsending av binære klikkkoordinatar (påkravd)
- `browser_id`: nettlesarbindingsidentifikator `string | Uint8Array` (påkravd, ingen standardgenerering)
- `fetch_bin`: binærforespørselsfunksjon (påkravd), signatur `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: tilbakekalling ved vellukka validering, tek imot tilgangstokenen `Uint8Array` frå bakenda
