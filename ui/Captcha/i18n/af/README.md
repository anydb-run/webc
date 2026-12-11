# Meerronde binêre klik-verifikasiekode

’n Klik-verifikasiekodekomponent gebaseer op ’n zero-afhanklikheid binêre raamprotokol, met ondersteuning vir intydse multitaalwisseling en konfigurasiegenerering, asook verifikasie-koppelvlakadresse; die klikverifikasie word heeltemal deur die agterkant afgehandel.

- Montering: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` gee die ontkoppelingsfunksie terug
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifieer in ’n glas-pop-up en ontvang die binêre toegangstoken `Uint8Array` wat deur die agterkant teruggegee word
- Die protokol-dekoderingsmodule is in die `js/`-gids geleë, gee ’n posisie-array terug en doen geen dinamiese objektoewysing nie

## Parameters

- `dom`: die monteringshouerknoop
- `create_url`: die `GET`-koppelvlakadres om die binêre uitdagingsraam te verkry (verplig)
- `verify_url`: die `POST`-koppelvlakadres om die binêre klikkoördinate in te dien (verplig)
- `browser_id`: blaaierbindingsidentifiseerder `string | Uint8Array` (verplig, geen verstekgenerering nie)
- `fetch_bin`: binêre aanvraer (verplig), met handtekening `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: terugroepfunksie na suksesvolle verifikasie, ontvang die toegangstoken `Uint8Array` wat deur die agterkant teruggegee is
