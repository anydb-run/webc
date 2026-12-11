# Viackolové binárne overenie výberom klikaním

Komponent na overenie výberom klikaním založený na binárnom rámikovom protokole bez závislostí, podporujúci reálne prepínanie medzi jazykmi a konfiguráciu adresy rozhrania na generovanie a overovanie; overenie kliknutia sa úplne vykonáva na backende.

- Pripojenie: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` vracia funkciu na odpojenie
- Vyskakovacie okno: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` overuje v presklenom vyskakovacom okne a vráti binárny preukaz prístupu od backendu `Uint8Array`
- Modul na dekódovanie protokolu sa nachádza v adresári `js/`, vracia pole pozícií a nealokuje žiadne dynamické objekty

## Parametre

- `dom`: uzol kontajnera na pripojenie
- `create_url`: adresa rozhrania `GET` na získanie binárneho výzovového rámika (povinné)
- `verify_url`: adresa rozhrania `POST` na odoslanie binárnych súradníc kliknutia (povinné)
- `browser_id`: identifikátor viazaný na prehliadač `string | Uint8Array` (povinné, bez predvoleného generovania)
- `fetch_bin`: binárny vyvolávač požiadaviek (povinné), so signatúrou `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: spätné volanie pri úspešnom overení, prijíma preukaz prístupu vrátený backendom `Uint8Array`
