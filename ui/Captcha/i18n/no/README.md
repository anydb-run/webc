# Binær klikkvalidering i flere runder

Komponent for klikkbasert valideringskode basert på binærkodingsprotokollen i `@i18n.site/icode`. Innebygd `POST /captcha` for utfordringssending, originalposisjonsoppdatering ved feil, sanntidsveksling mellom flere språk og FIFO-kø for serielle popup-vinduer. Tilpasset server-side valideringskodemiddleware i `hix`-rammeverket og aktiv validering med `reqCap`.

- Montering: `Captcha(dom, onSubmit, opt_li?)` returnerer en avmonteringsfunksjon. Sender `POST`-forespørsel til `CAP_PATH` (standard `/captcha`) for å hente `Challenge`-ramme. Når klikk er fullført, kodes `(Seed, Vec<(u16, u16)>)` og `onSubmit(frame, signal)` kalles: ved returnering av `Uint8Array` oppdateres utfordringen på stedet, ved returnering av `false` hentes ny utfordring, ved returnering av `true` eller `undefined` overgår komponenten til fullføringsstatus og utløser `CAP_DONE`
- Popup: `captchaOpen(onSubmit, opt_li?)` kjører valideringskoden i et glass-popup-vindu og videregir `onSubmit`. Ved fullføring returneres `true`, ved lukking av popup-vinduet eller avbrudd via ekstern `CAP_SIGNAL` returneres `undefined`
- Integrasjon: `captchaSolver(opt_li?)` returnerer `[handler, abort]`, en FIFO-kø for seriell popup-behandling. `captchaSolve` er standardinstansen og kan sendes direkte inn i `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Når flere valideringskoder utløses samtidig, behandles de én etter én i ankomstrekkefølge. Dersom et anrop som venter i køen avbrytes med `AbortSignal`, avsluttes det umiddelbart uten å forstyrre det pågående popup-vinduet. Avbrudd av det aktive anropet eller lukking av popup-vinduet fører til at køen går videre til neste ventende element
- Koding/dekoding: `js/codec.js` gjenbruker `challengeDecode` og `clickEncode` eksportert fra `@i18n.site/icode`. Koordinatene overføres direkte som tallarrayer

## Konstanter for alternativer (`[[nøkkel, verdi], ...]`)

- `CAP_PATH`: `POST`-sti eller adresse for å hente utfordringsrammer, standard `/captcha`
- `CAP_CHALLENGE`: Valgfri forhåndsinnlastet binær utfordringsramme som `Uint8Array`. Ved feil i tolking tilbakestilles automatisk til `CAP_PATH`
- `CAP_DOM`: Valgfritt rot-element for popup-montering
- `CAP_SIGNAL`: Valgfri `AbortSignal` som lukker popup-vinduet og avbryter pågående forespørsler ved avbrudd
- `CAP_DONE`: Valgfull fullføringscallback som utløses etter at bestått-statusvisningen er avsluttet
- `SOLVER_FN` / `SOLVER_ABORT`: Konstanter for indeksene i tuplet som `captchaSolver()` returnerer
