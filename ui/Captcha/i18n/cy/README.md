# Cerdyn hawliad dewis pwyntiau binara aml-gylch

Cydran dilysu clicio sy'n seiliedig ar protocol codio binwrol `@i18n.site/icode`, gyda chymorth mewnol ar gyfer tynnu her trwy `POST /captcha`, adnewyddu ar y safle os methu, newid iaith mewn amser real, a phori ffenestri ffynhonnell FIFO, yn gydnaws â chanolrwydd dilysu gwasanaeth fframwaith `hix` a dilysu gweithredol `reqCap`.

- Gosod: `Captcha(dom, onSubmit, opt_li?)` sy'n dychwelyd ffwythiant dadgosod. Drwy gais `POST` i `CAP_PATH` (yn ddiofyn `/captcha`), caiff ffrâm `Challenge` ei chael; ar ôl cwblhau clicio, codir `(Seed, Vec<(u16, u16)>)` ac mae'n galw `onSubmit(frame, signal)`: os yw'n dychwelyd `Uint8Array`, mae'r her yn cael ei hadnewyddu ar y safle; os yw'n dychwelyd `false`, mae'r her yn cael ei thynnu eto; os yw'n dychwelyd `true` neu `undefined`, mae'n mynd i'r cyflwr cwblhau ac yn sbarduno `CAP_DONE`
- Ffenestri pop-up: `captchaOpen(onSubmit, opt_li?)` sy'n rhedeg y dilysiad mewn ffenestri pop-up gwydr ac yn trosglwyddo `onSubmit` trwyddyn; pan fydd yn cwblhau, mae'n dychwelyd `true`, ac os caiff y ffenestri ei chau neu gais `CAP_SIGNAL` allanol yn ei atal, mae'n dychwelyd `undefined`
- Integreiddio: `captchaSolver(opt_li?)` sy'n dychwelyd `[handler, abort]`, sef prosesydd ffenestri pop-up FIFO; `captchaSolve` yw'r enghraifft ddiofyn, a gellir ei phasio'n uniongyrchol i `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Pan fydd sawl cais dilysu'n cael eu sbarduno ar yr un pryd, caiff y ffenestri eu harddangos un wrth un yn ôl trefn y cyntaf i ddod; os caiff galw sy'n aros yn y pori ei atal gan `AbortSignal`, mae'n gadael ar unwaith heb rwystro'r ffenestri presennol; os caiff y galw gweithredol presennol ei atal neu caiff y ffenestri ei chau, mae'n symud i'r eitem nesaf sy'n aros
- Codio a dadgodio: mae `js/codec.js` yn ailgymeru `@i18n.site/icode` ac yn allforio `challengeDecode` a `clickEncode`; mae'r cyfesurynnau yn cael eu pasio'n uniongyrchol fel trefniant o rifau

## Cysonion dewis (`[[allwedd, gwerth], ...]`)

- `CAP_PATH`: llwybr neu gyfeiriad `POST` ar gyfer cael ffrâm her, yn ddiofyn `/captcha`
- `CAP_CHALLENGE`: ffrâm her binwrol `Uint8Array` y gellir ei rhaglwytho'n ddewisol; os methu dadansoddi, mae'n dychwelyd yn awtomatig i `CAP_PATH`
- `CAP_DOM`: nod cynhwysydd dewisol ar gyfer gosod y ffenestri pop-up
- `CAP_SIGNAL`: `AbortSignal` dewisol; pan fydd yn cael ei atal, mae'n cau'r ffenestri ac yn canslo ceisiadau sydd ar y ffordd
- `CAP_DONE`: galwad ôl-gyflawni dewisol, a sbardunir ar ôl i'r cyflwr llwyddiant ddod i ben
- `SOLVER_FN` / `SOLVER_ABORT`: cysonion mynegai'r tŵl a ddychwelir gan `captchaSolver()`
