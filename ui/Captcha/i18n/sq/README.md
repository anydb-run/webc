# Verifikuesi i zgjedhjes së pikash binar me disa raunde

Përbërës i verifikimit me zgjedhje pikash, i bazuar në protokollin e kuadreve binare me varësi zero, i cili mbështet ndërrimin në kohë reale të gjuhëve, gjenerimin e konfigurimit dhe adresat e ndërfaqes së verifikimit. Verifikimi i klikimeve kryhet plotësisht nga backend-i.

- Montim: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` kthen funksionin e demontimit
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifikon në një dritare pop-up me efekt xhami dhe kthen tokenin e kalimit binar `Uint8Array` të dërguar nga backend-i
- Moduli i dekodimit të protokollit ndodhet në direktorin `js/`, kthen vektorin e pozicionëve, me alokim zero të objekteve dinamike

## Parametrat

- `dom`: nyja e enës së montimit
- `create_url`: adresa e ndërfaqes `GET` për marrjen e kuadrit të sfidës binare (e detyrueshme)
- `verify_url`: adresa e ndërfaqes `POST` për dërgimin e koordinatave të klikimit binar (e detyrueshme)
- `browser_id`: identifikuesi i lidhur me shfletuesin `string | Uint8Array` (e detyrueshme, pa gjenerim default)
- `fetch_bin`: kërkesuesi binar (e detyrueshme), me nënshkrim `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: thirrje pas verifikimit të suksesshëm, merr tokenin e kalimit `Uint8Array` të dërguar nga backend-i
