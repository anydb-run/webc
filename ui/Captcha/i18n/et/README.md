# Mitmevooruline binaarne punktivaliku kinnituskood

Nullsõltuvustest vaba binaarsete raamide protokolli põhine punktivaliku kinnituskoodi komponent, mis toetab mitme keele reaalajas vahetamist ja genereerib kontrolli- ning kinnitamislüüsi aadresse; klõpsu kontroll jätetakse täielikult taustsüsteemi hooleks.

- Ühendamine: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` tagastab lahutamise funktsiooni
- Hüpikaken: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` kinnitab klaasist hüpikaknas ning tagastab taustsüsteemilt saadud binaarse juurdepääsulehe `Uint8Array`
- Protokolli dekodeerimismoodul asub katalogis `js/`, tagastab positsioonide massiivi ja ei eralda dünaamiliselt objekte

## Parameetrid

- `dom`: ühendamise konteinerisõlme
- `create_url`: binaarse väljakutseraami hankimise `GET`-liidese aadress (kohustuslik)
- `verify_url`: binaarsete klõpsukoordinaatide esitamise `POST`-liidese aadress (kohustuslik)
- `browser_id`: brauseri sidumise identifikaator `string | Uint8Array` (kohustuslik, vaikimisi ei genereerita)
- `fetch_bin`: binaarsete päringute tegija (kohustuslik), signatuur `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: kinnitamise õnnestumise tagasisidefunktsioon, mis võtab vastu taustsüsteemilt saadud juurdepääsulehe `Uint8Array`
