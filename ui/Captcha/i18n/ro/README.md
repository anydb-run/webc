# Captcha de selecție binară pe mai multe runde

Componentă de verificare prin selectare cu clic, bazată pe protocolul de codificare binară `@i18n.site/icode`, cu preluare integrată a provocării prin `POST /captcha`, reîncărcare pe loc la eșec, comutare în timp real între limbi și coadă FIFO serială de ferestre pop-up, compatibilă cu middleware-ul de verificare a codurilor de pe server al framework-ului `hix` și cu verificarea activă `reqCap`.

- Montare: `Captcha(dom, onSubmit, opt_li?)` returnează o funcție de dezmontare. Prin cererea `POST` către `CAP_PATH` (implicit `/captcha`) se obține cadrul `Challenge`; după finalizarea clicurilor, se codifică `(Seed, Vec<(u16, u16)>)` și se apelează `onSubmit(frame, signal)`: la returnarea unui `Uint8Array`, provocarea se reîncarcă pe loc; la returnarea lui `false`, provocarea se preia din nou; la returnarea lui `true` sau `undefined`, se intră în starea de finalizare și se declanșează `CAP_DONE`
- Fereastră pop-up: `captchaOpen(onSubmit, opt_li?)` rulează verificarea într-o fereastră pop-up de tip glass și transmite `onSubmit` mai departe; la finalizare returnează `true`, iar la închiderea ferestrei pop-up sau la întreruperea prin `CAP_SIGNAL` extern returnează `undefined`
- Integrare: `captchaSolver(opt_li?)` returnează `[handler, abort]`, un procesor FIFO serial pentru ferestre pop-up; `captchaSolve` este instanța implicită și poate fi transmisă direct prin `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Când sunt declanșate simultan mai multe cereri de verificare, ferestrele pop-up apar una câte una, în ordinea sosirii; dacă o apelare aflată în așteptare în coadă este întreruptă de un `AbortSignal`, se închide imediat fără a perturba fereastra pop-up curentă; întreruperea apelării active sau închiderea ferestrei pop-up comută imediat la următorul element din așteptare
- Codificare/decodificare: `js/codec.js` reutilizează `challengeDecode` și `clickEncode` exportate de `@i18n.site/icode`, coordonatele fiind transmise direct ca tablouri de numere

## Constante de opțiuni (`[[cheie, valoare], ...]`)

- `CAP_PATH`: calea sau adresa `POST` pentru preluarea cadrului de provocare, implicit `/captcha`
- `CAP_CHALLENGE`: cadru binar de provocare `Uint8Array` opțional, preîncărcat; în caz de eșec la parsare, se revine automat la `CAP_PATH`
- `CAP_DOM`: nod opțional al containerului pentru montarea ferestrei pop-up
- `CAP_SIGNAL`: `AbortSignal` opțional; la întrerupere, închide fereastra pop-up și anulează cererile în curs
- `CAP_DONE`: funcție de completare opțională, declanșată după încheierea afișării stării de succes
- `SOLVER_FN` / `SOLVER_ABORT`: constante pentru indicii tuplului returnat de `captchaSolver()`
