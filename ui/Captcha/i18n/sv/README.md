# Flerstegs binär klickvalsverifiering

En klickbaserad CAPTCHA-komponent byggd på binärkodningsprotokollet `@i18n.site/icode`, med inbyggd utmaningshämtning via `POST /captcha`, uppdatering på plats vid misslyckande, realtidsväxling mellan flera språk samt en FIFO-kö för sekventiella popup-fönster. Anpassad för `hix`-ramverkets serversidescapTCHA-middleware samt aktiv verifiering via `reqCap`.

- Montering: `Captcha(dom, onSubmit, opt_li?)` returnerar en avmonteringsfunktion. En `POST`-begäran till `CAP_PATH` (standard `/captcha`) hämtar en `Challenge`-ruta; efter klickens slutförande kodas `(Seed, Vec<(u16, u16)>)` och `onSubmit(frame, signal)` anropas: om en `Uint8Array` returneras uppdateras utmaningen på plats, om `false` returneras hämtas en ny utmaning, om `true` eller `undefined` returneras övergår komponenten till slutfört läge och utlöser `CAP_DONE`.
- Popup: `captchaOpen(onSubmit, opt_li?)` kör CAPTCHA:en i ett glaspopup-fönster och vidarebefordrar `onSubmit`. Returnerar `true` vid slutförande; returnerar `undefined` om popup-fönstret stängs eller om en extern `CAP_SIGNAL` avbryter.
- Integration: `captchaSolver(opt_li?)` returnerar en `[handler, abort]` FIFO-processor för sekventiella popup-fönster; `captchaSolve` är standardinstansen och kan skickas direkt till `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Vid samtidiga CAPTCHA-begäran visas popup-fönster ett i taget i turordning. En anropare som väntar i kön och avbryts av en `AbortSignal` avslutas omedelbart utan att störa det pågående popup-fönstret; avbrott av den aktiva anroparen eller stängning av popup-fönstret leder till nästa väntande anropare.
- Kodning/avkodning: `js/codec.js` återanvänder `@i18n.site/icode` och exporterar `challengeDecode` samt `clickEncode`; koordinater överförs direkt som numeriska arrayer.

## Alternativkonstanter (`[[nyckel, värde], ...]`)

- `CAP_PATH`: `POST`-sökväg eller adress för att hämta utmaningsrutan, standard `/captcha`.
- `CAP_CHALLENGE`: Valfri förhandsbelastad binär utmaningsruta som `Uint8Array`; vid misslyckad parsning återgår automatiskt till `CAP_PATH`.
- `CAP_DOM`: Valfri nod för montering av popup-fönstret.
- `CAP_SIGNAL`: Valfri `AbortSignal`; vid avbrott stängs popup-fönstret och pågående begäran avbryts.
- `CAP_DONE`: Valfri slutförandekollback som utlöses efter att genomgångsläget har visats.
- `SOLVER_FN` / `SOLVER_ABORT`: Indexkonstanter för tupeln som returneras av `captchaSolver()`.
