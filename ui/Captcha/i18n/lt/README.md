# Daugiapakopis dvejetainis spustelėties pasirinkimo patvirtinimas

Remiantis `@i18n.site/icode` dvejetainio kodavimo protokolu sukurtas paspaudimo tipo patvirtinimo kodo komponentas, integruotai turintis `POST /captcha` iššūkio gavimą, nesėkmės atveju atnaujinimą toje pačioje vietoje, realaus laiko kalbų perjungimą ir FIFO eilės iššokančiųjų langų eilę, pritaikytą `hix` framework serverio patvirtinimo kodų tarpinei programai ir `reqCap` aktyviam patvirtinimui.

- Prisijungimas: `Captcha(dom, onSubmit, opt_li?)` grąžina atjungimo funkciją. Siunčiant `POST` užklausą į `CAP_PATH` (numatytasis – `/captcha`), gaunamas `Challenge` kadras; paspaudus visas pozicijas, koduojamas `(Seed, Vec<(u16, u16)>)` ir iškviečiama `onSubmit(frame, signal)`: grąžinus `Uint8Array`, iššūkis atnaujinamas toje pačioje vietoje; grąžinus `false`, iššūkis gaunamas iš naujo; grąžinus `true` arba `undefined`, pasiekiama užbaigimo būsena ir suaktyvinamas `CAP_DONE`
- Iššokantysis langas: `captchaOpen(onSubmit, opt_li?)` vykdo patvirtinimo kodą stikliniame iššokančiame lange ir perduoda `onSubmit` toliau; užbaigus grąžinama `true`, o uždarius langą arba išoriniam `CAP_SIGNAL` nutraukus – grąžinama `undefined`
- Integravimas: `captchaSolver(opt_li?)` grąžina `[handler, abort]` – FIFO eilės iššokančiųjų langų tvarkyklę; `captchaSolve` yra numatytasis egzempliorius, kurį galima tiesiogiai perduoti kaip `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Vienu metu suaktyvinus kelias patvirtinimo kodų užklausas, iššokantieji langai atidaromi pagal „kas pirmas atėjo, tas pirmas aptarnautas" principą; jei eilėje laukiantis iškvietimas nutraukiamas `AbortSignal`, jis nedelsiant baigiamas, neužtrkdamas dabartinio iššokančiojo lango; nutraukus dabartinį aktyvų iškvietimą arba uždarius langą, pereinama prie kito laukiančio elemento
- Kodavimas ir dekodavimas: `js/codec.js` pernaudoja iš `@i18n.site/icode` eksportuojamus `challengeDecode` ir `clickEncode`, o koordinates perduoda tiesiogiai kaip skaičių masyvą

## Parinkčių konstantos (`[[raktas, vertė], ...]`)

- `CAP_PATH`: `POST` kelias arba adresas, iš kurio gaunamas iššūkio kadras; numatytasis – `/captcha`
- `CAP_CHALLENGE`: neprivalomas iš anksto įkeliamas dvejetainis iššūkio kadras `Uint8Array`; išanalizavus nepavykus, automatiškai grįžtama prie `CAP_PATH`
- `CAP_DOM`: neprivalomas iššokančiojo lango tvirtinimo konteinerio mazgas
- `CAP_SIGNAL`: neprivalomas `AbortSignal`; nutraukus uždariamas iššokantysis langas ir atšaukiamos vykdomos užklausos
- `CAP_DONE`: neprivalomas užbaigimo skambutis, suaktyvinamas pasibaigus sėkmės būsenos atvaizdavimui
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` grąžinamo tuple indeksų konstantos
