# Hainbat txandako binario klik-hautaketa egiaztapen-kodea

`@i18n.site/icode` binario-kodeatze-protokoloan oinarritutako klik-egiaztapen-konponentea; barnean ditu `POST /captcha` desafioa eskuratzeko mekanismoa, jatorrizko lekuan huts egitean berrabiaraztea, hizkuntzen arteko tarte errealeko trukea eta FIFO ilara serialeko pantaila flotatzaileen konoa. `hix` markoaren zerbitzari-aldeko egiaztapen-bitartekariarekin eta `reqCap` egiaztapen aktiboarekin bateragarria da.

- Atxikitzea: `Captcha(dom, onSubmit, opt_li?)` desatxikuntza-funtzio bat itzultzen du. `POST` eskaera baten bidez `CAP_PATH` (lehenetsiz `/captcha`) helbidera joanez `Challenge` fotograma eskuratzen da; klikak amaitutakoan `(Seed, Vec<(u16, u16)>)` kodetuta `onSubmit(frame, signal)` deitzen da: `Uint8Array` bat itzultzen bada, desafioa jatorrizko lekuan berrabiarazten da; `false` itzultzen bada, desafioa berriz eskuratzen da; `true` edo `undefined` itzultzen bada, amaitutako egoerara igarotzen da eta `CAP_DONE` aktibatzen da.
- Pantaila flotatzailea: `captchaOpen(onSubmit, opt_li?)` egiaztapena pantaila flotatzaile garden batean exekutatzen du eta `onSubmit` zuzenean transmititzen du; amaitzean `true` itzultzen du, pantaila ixtea edo kanpoko `CAP_SIGNAL`-ek bertan behera uztea `undefined` itzultzen du.
- Integrazioa: `captchaSolver(opt_li?)` `[handler, abort]` FIFO ilara serialeko pantaila flotatzaileen prozesatzailea itzultzen du; `captchaSolve` da instantzia lehenetsia, eta zuzenean pasa daiteke `netConf([[NET_ON_CAPTCHA, captchaSolve]])`-ra. Egiaztapen-eskaera paralelo batzuk abiarazten direnean, zerbitzuaren iritsi-ordenan pantailak banan-banan agertzen dira; ilaran zain dagoen deialdia `AbortSignal`-ek bertan behera uzten duenean berehala amaitzen da, uneko pantaila eten gabe; uneko deialdia aktiboa bertan behera utzi edo pantaila ixtean, hurrengo zain dagoen elementura aldatzen da.
- Kodeatzea eta deskodeatzea: `js/codec.js`-k `@i18n.site/icode`-k esportatutako `challengeDecode` eta `clickEncode` berrerabiltzen ditu; koordenatuak zuzenean zenbakizko array gisa transmititzen dira.

## Aukera-konstanteak (`[[gakoa, balioa], ...]`)

- `CAP_PATH`: desafio-fotograma eskuratzeko `POST` bide edo helbidea; lehenetsiz `/captcha`.
- `CAP_CHALLENGE`: aurrez kargatzeko aukerako `Uint8Array` binarioaren desafio-fotograma; deskonposatzeak huts eginez gero, automatikoki `CAP_PATH`-ra itzultzen da.
- `CAP_DOM`: pantaila flotatzailea atxikitzeko aukerako edukiontziko nodoa.
- `CAP_SIGNAL`: aukerako `AbortSignal` bat; bertan behera uztean pantaila ixten du eta zeharkako eskaerak kanulatzen ditu.
- `CAP_DONE`: aukerako amaitze-eragiketa; arrakastaren egoera erakutsita amaitu ondoren aktibatzen da.
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()`-k itzulitako tuplaren indize-konstanteak.
