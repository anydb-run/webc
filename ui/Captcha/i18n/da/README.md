# Flerspørgels binær klikkecaptcha

Klikvalideringskomponent baseret på binærkodningsprotokollen i `@i18n.site/icode`. Indbygget `POST /captcha`-udfordringshentning, opdatering af den aktuelle udfordring ved fejl, realtidskift mellem flere sprog samt FIFO-kø til sekventielle pop op-vinduer. Kompatibel med server-side valideringskodemiddleware i `hix`-frameworket og aktiv validering via `reqCap`.

- Montering: `Captcha(dom, onSubmit, opt_li?)` returnerer en afinstallationsfunktion. En `POST`-forespørgsel til `CAP_PATH` (standard `/captcha`) henter `Challenge`-billedet; efter klikkodning af `(Seed, Vec<(u16, u16)>)` kaldes `onSubmit(frame, signal)`: ved returnering af `Uint8Array` opdateres udfordringen på den aktuelle placering, ved returnering af `false` hentes udfordringen igen, ved returnering af `true` eller `undefined` overgår komponenten til færdig tilstand og udløser `CAP_DONE`.
- Pop op-vindue: `captchaOpen(onSubmit, opt_li?)` kører valideringskoden i et glaspop op-vindue og videresender `onSubmit`. Ved afslutning returneres `true`; ved lukning af pop op-vinduet eller afbrydelse via ekstern `CAP_SIGNAL` returneres `undefined`.
- Integration: `captchaSolver(opt_li?)` returnerer `[handler, abort]`, en FIFO-processor til sekventielle pop op-vinduer; `captchaSolve` er standardinstansen og kan overføres direkte som `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Ved samtidige forespørgsler om flere valideringskoder vises vinduerne én efter én i den rækkefølge, forespørgslerne modtages. Hvis en afventende kald i køen afbrydes af en `AbortSignal`, afsluttes den øjeblikkeligt uden at forstyrre det aktuelle pop op-vindue. Afbrydelse af den aktive kald eller lukning af pop op-vinduet skifter straks til næste afventende element.
- Kodning/afkodning: `js/codec.js` genbruger eksporterne fra `@i18n.site/icode`, `challengeDecode` og `clickEncode`; koordinater overføres direkte som numeriske arrayer.

## Konstante indstillingsmuligheder (`[[nøgle, værdi], ...]`)

- `CAP_PATH`: `POST`-sti eller adresse til hentning af udfordringsbilledet, standard `/captcha`.
- `CAP_CHALLENGE`: Valgfri forudindlæst binær udfordring som `Uint8Array`; ved fejl under fortolkning falder systemet automatisk tilbage til `CAP_PATH`.
- `CAP_DOM`: Valgfrit container-nod, hvor pop op-vinduet monteres.
- `CAP_SIGNAL`: Valgfri `AbortSignal`, der ved afbrydelse lukker pop op-vinduet og annullerer igangværende forespørgsler.
- `CAP_DONE`: Valgfri callback ved afslutning, som udløses efter at statusvisningen er afsluttet.
- `SOLVER_FN` / `SOLVER_ABORT`: Konstante indeks for de elementer, der returneres i tuplen fra `captchaSolver()`.
