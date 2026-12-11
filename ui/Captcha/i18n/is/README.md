# Fjölumferðar tvíundar-smellauðkenningar

Smellkóðarþáttur byggður á tvíundarrammaferli án háðs, styður rauntímaskiptingu á mörgum tungumálum og stillingagerð á slóðum viðmóts til aðs og staðfestingar; öll smellkannan er í höndum bakenda.

- Festing: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` skilar afnámaraðgerð
- Stökkgluggi: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` staðfestir í glerglugga og skilar tvíundarleyfismerkinu `Uint8Array` sem bakendinn skilar aftur
- Þáttur fyrir afkóðun ferlisins er í möppunni `js/`, skilar staðsetningarvella og gerðir ekki neina hreyfanlega hlutbúnað

## Stiklar

- `dom`: höfunn sem þátturinn festist í
- `create_url`: `GET`-slóð viðmóts til að sækja tvíundaráskorunarramma (skyldulegt)
- `verify_url`: `POST`-slóð viðmóts til að senda inn tvíundar-smellstaðsetningar (skyldulegt)
- `browser_id`: auðkenni fyrir tengingu við vað `string | Uint8Array` (skyldulegt, engin sjálfkrafa gerð)
- `fetch_bin`: tvíundarbeiðnir (skyldulegt), með undirskriftinni `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: afturkallun við góðkenningu, tekur við leyfismerkinu `Uint8Array` sem bakendinn skilar
