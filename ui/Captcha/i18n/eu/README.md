# Hainbat txandako binario klik-hautaketa egiaztapen-kodea

Mendatasunik gabeko binario-foi protokoloan oinarritutako klik-hautaketa egiaztapen-kode osagai bat da; hainbat hizkuntzen benetako denborako trukea, konfigurazio-sortzea eta egiaztapen-eremuko helbideak babesten ditu, eta kliken egiaztapena guztiz atzeko sistemari utzita dago.

- Muntaketa: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` deskonpontze-funtzioa itzultzen du
- Leihoa: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` beira-estiluko leiho pop-uptan egiaztatzen du eta atzeko sistemak itzulitako binario pasabide-tokena, `Uint8Array` motakoa, itzultzen du
- Protokoloaren deskodetze-modulua `js/` direktorioan dago; kokapenen arraya itzultzen du, objektu dinamikorik esleituta gabe

## Parametroak

- `dom`: muntatzeko edukiontziko nodoa
- `create_url`: binario erronka-foia eskuratzeko `GET` eremuko helbidea (beharrezkoa)
- `verify_url`: binario klik-koordenatuak bidaltzeko `POST` eremuko helbidea (beharrezkoa)
- `browser_id`: arakatzailearekin lotutako identifikatzailea, `string | Uint8Array` (beharrezkoa; ez da berez sortzen)
- `fetch_bin`: binario-eskaera tresna (beharrezkoa), sinadura: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: egiaztapen arrakastatsuaren deitzeko funtzioa; atzeko sistemak itzulitako pasabide-tokena, `Uint8Array` motakoa, jasotzen du
