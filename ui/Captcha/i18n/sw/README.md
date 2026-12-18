# Captcha ya Kubofya kwa Binary Mara Nyingi

Kijenzi cha uthibitisho wa kubonyeza kinachotegemea itifaki ya msimbio wa binary ya `@i18n.site/icode`, kinachojumuisha kupata changamoto kwa `POST /captcha`, kuboresha mahali pale baada ya kushindwa, kubadilisha lugha kwa wakati halisi na safu ya pop-up ya FIFO ya mfululizo, na kinacholingana na middleware ya uthibitisho ya seva ya fremu ya `hix` na uthibitisho wa kutumia wa `reqCap`.

- Uunganishaji: `Captcha(dom, onSubmit, opt_li?)` inarudisha utendaji wa kuondoa. Kwa ombi la `POST` kwenye `CAP_PATH` (kwa chaguo msingi `/captcha`), inapata fremu ya `Challenge`; baada ya kukamilisha kubonyeza, inasimbua `(Seed, Vec<(u16, u16)>)` kuita `onSubmit(frame, signal)`: ikiinua `Uint8Array`, changamoto inaboreshwa mahali pale; ikiinua `false`, changamoto inapewa upya; ikiinua `true` au `undefined`, inaingia hali ya kukamilika na kuzindua `CAP_DONE`.
- Pop-up: `captchaOpen(onSubmit, opt_li?)` hufanya uthibitisho ndani ya pop-up ya kioo na kuipitisha `onSubmit` moja kwa moja; inarudisha `true` ukamilika, na `undefined` ikiwa pop-up imefungwa au `CAP_SIGNAL` ya nje imekatiza.
- Ujumuishaji: `captchaSolver(opt_li?)` inarudisha `[handler, abort]`, mchakati wa pop-up ya FIFO ya mfululizo; `captchaSolve` ni mfano wa chaguo msingi na unaweza kupelekwa moja kwa moja kwenye `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Wakati maombi mengi ya uthibitisho yanazinduliwa kwa wakati mmoja, pop-up hufunguliwa moja baada ya nyingine kwa mpangilio wa kwanza kuingia, kwanza kuhudumiwa; ikiwa ombi linalosubiri kwenye safu linakatizwa na `AbortSignal`, linatoka mara moja bila kuvuruga pop-up inayofanywa kwa sasa; kukatiza ombi linalofanywa kwa sasa au kufunga pop-up kunahamisha moja kwa moja kwenye ombi linalofuata linalosubiri.
- Kusimbua na kufumbua: `js/codec.js` inatumia tena `challengeDecode` na `clickEncode` zilizotolewa na `@i18n.site/icode`, huku viwianishi vikipelekwa moja kwa moja kama orodha ya namba.

## Vigezo vya chaguo (`[[ufunguo, thamani], ...]`)

- `CAP_PATH`: Njia au anwani ya `POST` ya kupata fremu ya changamoto, kwa chaguo msingi `/captcha`.
- `CAP_CHALLENGE`: `Uint8Array` ya fremu ya changamoto ya binary inayoweza kubakiwa mapema; ikiwa utoambuzi unashindwa, inarudi kwenye `CAP_PATH` kiotomatiki.
- `CAP_DOM`: Nodi ya chaguo ya chombo cha kuunganisha pop-up.
- `CAP_SIGNAL`: `AbortSignal` ya chaguo; inapokatiza, hufunga pop-up na kughairi maombi yaliyokuwa kwenye njia.
- `CAP_DONE`: Faida ya kuitwa ya kukamilika ya chaguo, inayozinduliwa baada ya kuonyesha hali ya kufaulu.
- `SOLVER_FN` / `SOLVER_ABORT`: Vigezo vya fahirisi vya tuple inayorudishwa na `captchaSolver()`.
