# Viackolové binárne overenie výberom klikaním

Komponenta overovacieho kódu na klikanie založená na binárnom kódovacom protokole `@i18n.site/icode` so zabudovaným načítavaním výzvy cez `POST /captcha`, obnovovaním na mieste pri zlyhaní, reálnym prepínaním viacerých jazykov a sériovým radom modálnych okien FIFO, kompatibilná so serverovým middlewareom overovacích kódov rámca `hix` a aktívnym overovaním `reqCap`.

- Namontovanie: `Captcha(dom, onSubmit, opt_li?)` vracia funkciu na odmontovanie. Pomocou požiadavky `POST` na `CAP_PATH` (predvolene `/captcha`) sa načíta rámec `Challenge`; po dokončení kliknutia sa zakóduje `(Seed, Vec<(u16, u16)>)` a zavolá sa `onSubmit(frame, signal)`: pri návrate `Uint8Array` sa výzva obnoví na mieste, pri návrate `false` sa výzva načíta znova, pri návrate `true` alebo `undefined` prejde do dokončeného stavu a spustí sa `CAP_DONE`.
- Modálne okno: `captchaOpen(onSubmit, opt_li?)` spustí overovací kód v presklenom modálnom okne a prepošle `onSubmit`; po dokončení vráti `true`, zatvorenie okna alebo prerušenie externým `CAP_SIGNAL` vráti `undefined`.
- Integrácia: `captchaSolver(opt_li?)` vracia `[handler, abort]`, sériový procesor modálnych okien FIFO; `captchaSolve` je predvolená inštancia, ktorú možno priamo odovzdať do `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Pri súbežnom spustení viacerých požiadaviek na overovací kód sa modálne okná zobrazujú postupne podľa poradia príchodu; ak sa čakajúce volanie v rade preruší pomocou `AbortSignal`, okamžite sa ukončí bez narušenia aktuálneho modálneho okna; prerušenie aktuálneho aktívneho volania alebo zatvorenie modálneho okna prejde na ďalšie čakajúcu položku.
- Kódovanie a dekódovanie: `js/codec.js` opätovne využíva `@i18n.site/icode` a exportuje `challengeDecode` a `clickEncode`; súradnice sa odovzdávajú priamo ako pole čísel.

## Konštanty možností (`[[kľúč, hodnota], ...]`)

- `CAP_PATH`: Cesta alebo adresa pre získanie rámca výzvy pomocou `POST`, predvolene `/captcha`.
- `CAP_CHALLENGE`: Voliteľný vopred načítaný binárny rámec výzvy typu `Uint8Array`; pri zlyhaní analýzy sa automaticky prejde na `CAP_PATH`.
- `CAP_DOM`: Voliteľný uzol kontajnera pre namontovanie modálneho okna.
- `CAP_SIGNAL`: Voliteľný `AbortSignal`; pri prerušení zatvorí modálne okno a zruší rozbehnuté požiadavky.
- `CAP_DONE`: Voliteľný spätný volač po dokončení, ktorý sa spustí po skončení zobrazenia úspešného stavu.
- `SOLVER_FN` / `SOLVER_ABORT`: Konštanty indexov dvojice vracanej z `captchaSolver()`.
