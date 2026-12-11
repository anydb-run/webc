# Flerspørgels binær klikkecaptcha

En klikkecaptcha-komponent baseret på en nulafhængig binær ramme-protokol, der understøtter realtidsskift mellem sprog samt konfigurationsgenerering og validering af interfaceadresser. Klikvalidering udføres udelukkende på backenden.

- Montering: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` returnerer en afinstallationsfunktion
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validerer i en glas-popup og returnerer den binære adgangstoken `Uint8Array` fra backenden
- Protokolafkodningsmodulet ligger i mappen `js/` og returnerer en positionsarray med nul dynamisk objektallokering

## Parametre

- `dom`: Monteringsbeholderens node
- `create_url`: `GET`-interfaceadresse til hentning af den binære udfordringsramme (påkrævet)
- `verify_url`: `POST`-interfaceadresse til indsendelse af binære klikkoordinater (påkrævet)
- `browser_id`: Browserbindingsidentifikator `string | Uint8Array` (påkrævet, genereres ikke som standard)
- `fetch_bin`: Binær anmodningshenter (påkrævet) med signatur `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Callback ved vellykket validering, modtager den backend-returnerede adgangstoken `Uint8Array`
