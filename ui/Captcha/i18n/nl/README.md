# Meerdelige binaire klik-captcha

Een klik-captchacomponent gebaseerd op een zero-dependency binair frameprotocol, met ondersteuning voor real-time taalmulti-taalwissel, configuratiegeneratie en verificatie van interfaceadressen; de klikverificatie wordt volledig door de backend afgehandeld.

- Mounten: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` retourneert een de-mountfunctie
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifieert in een glazen popup en retourneert de binaire toegangs-token `Uint8Array` van de backend
- De protocoldecoderingsmodule bevindt zich in de `js/`-map, retourneert een positie-array met zero dynamische objectallocatie

## Parameters

- `dom`: de containernode voor mounting
- `create_url`: het `GET`-interfaceadres voor het ophalen van het binaire uitdagingframe (verplicht)
- `verify_url`: het `POST`-interfaceadres voor het indienen van de binaire klikcoördinaten (verplicht)
- `browser_id`: de browserbinding-identificatie `string | Uint8Array` (verplicht, geen standaardgeneratie)
- `fetch_bin`: de binaire requestfunctie (verplicht), met signatuur `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback bij geslaagde verificatie, ontvangt de binaire toegangs-token `Uint8Array` van de backend
