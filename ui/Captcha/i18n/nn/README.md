# Fleirrundes binær klikk-CAPTCHA

Komponent for punktvalidering basert på binærkodingsprotokollen til `@i18n.site/icode`, med innebygd utfordringshenting via `POST /captcha`, oppdatering på stad ved feil, sanntidsbytte av fleire språk og ein FIFO-kø for serielle popup-vindauge. Tilpassa for server-side captcha-middleware i `hix`-rammeverket og aktiv validering med `reqCap`.

- Montering: `Captcha(dom, onSubmit, opt_li?)` returnerer ein avmonteringsfunksjon. Ein `POST`-forespurnad til `CAP_PATH` (standard `/captcha`) hentar `Challenge`-biletet; etter klikk blir `(Seed, Vec<(u16, u16)>)` koda og `onSubmit(frame, signal)` blir kalla: ved retur av `Uint8Array` blir utfordringa oppdatert på stad, ved retur av `false` blir utfordringa henta på nytt, ved retur av `true` eller `undefined` går ein i fullføringsmodus og utløyser `CAP_DONE`
- Popup-vindauge: `captchaOpen(onSubmit, opt_li?)` køyrer captchaen i eit glasert popup-vindauge og vidareformidlar `onSubmit`. Ved fullføring returnerer han `true`; ved lukking av vindauget eller avbrot frå ekstern `CAP_SIGNAL` returnerer han `undefined`
- Integrasjon: `captchaSolver(opt_li?)` returnerer `[handler, abort]`, ein FIFO-processor for serielle popup-vindauge; `captchaSolve` er standardinstansen og kan sendast direkte inn i `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Når fleire captchaforespurnader blir utløyste samstundes, opnast popup-vindauga éin etter ein i FIFO-rekkjefølgja; dersom ein kalle i køen blir avbroten av ein `AbortSignal`, avsluttar han straks utan å forstyrre det noverande popup-vindauget. Ved avbrot av den aktive kallen eller lukking av vindauget, går ein over til neste element i køen
- Koding og dekoding: `js/codec.js` gjenbrukar `challengeDecode` og `clickEncode` eksportert frå `@i18n.site/icode`, koordinatar overførast direkte som tallfelt

## Konstantar for alternativ (`[[nøkkel, verdi], ...]`)

- `CAP_PATH`: `POST`-stien eller adressa for henting av utfordringsbiletet, standard `/captcha`
- `CAP_CHALLENGE`: Ein valfri, føreinnlasta binær utfordringsbilete som `Uint8Array`; ved parsefeil ruller han automatisk tilbake til `CAP_PATH`
- `CAP_DOM`: Ein valfri nodus for festing av popup-vindauget
- `CAP_SIGNAL`: Ein valfri `AbortSignal`; ved avbrot blir popup-vindauget lukka og pågående forespurnader kansellerte
- `CAP_DONE`: Ein valfri fullføringskallbakke som blir utløyst etter at godkjenningsstatusen er vist
- `SOLVER_FN` / `SOLVER_ABORT`: Indeks-konstantar for tupelen som `captchaSolver()` returnerer
