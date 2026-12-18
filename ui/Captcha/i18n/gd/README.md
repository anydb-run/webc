# Dearbhaidh taghaidh-bhunaidh ioma-ruith

Co-phàirt dearbhaidh le taghadh stèidhichte air pròtacal còdachaidh dhìreach `@i18n.site/icode`, le `POST /captcha` airson dùbhlan a tharraing, ùrachadh air an àite nuair a dh'fhalbh e ceàrr, eadar-ghluasad beò ioma-chànanach agus sreath phop-up FIFO; freagarrach do mheadhan-bhogaidh dearbhaidh frithealaiche fhrèam `hix` agus dearbhadh gnìomhach `reqCap`.

- Ceangal: `Captcha(dom, onSubmit, opt_li?)` a' tilleadh gnìomh dì-cheangail. Tron iarrtas `POST` gu `CAP_PATH` (àbhaisteach `/captcha`), gheibhear frèam `Challenge`; às deidh briogadh a chrìochnachadh, còdaich `(Seed, Vec<(u16, u16)>)` agus gairm `onSubmit(frame, signal)`: ma thilleas e `Uint8Array`, ùraich an dùbhlan air an àite; ma thilleas e `false`, tarraing an dùbhlan a-rithist; ma thilleas e `true` no `undefined`, tèid a-steach don staid chrìochnaichte agus cuir `CAP_DONE` an gnìomh.
- Pop-up: `captchaOpen(onSubmit, opt_li?)` a' ruith an dearbhaidh ann am pop-up glainne agus a' cur `onSubmit` tron a-rud; ma thèid a chrìochnachadh, tilleas e `true`; ma thèid am pop-up a dhùnadh no ma chuireas `CAP_SIGNAL` bhon taobh a-muigh stad, tilleas e `undefined`.
- Amalachadh: `captchaSolver(opt_li?)` a' tilleadh `[handler, abort]`, làimhseachair pop-up FIFO sreathach; `captchaSolve` 's e an eisimpleir àbhaisteach, agus faodar a chur gu dìreach a-steach do `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Nuair a bhrosnaichear iarrtasan dearbhaidh ioma-chonaltraichte, seall na pop-ups fear às deidh fear a rèir òrdugh a' chiad-fhàgaidh; ma chuirear stad air gairm a tha a' feitheamh san sreath le `AbortSignal`, falbhaidh e sa bhad gun am pop-up làithreach a bhriseadh; ma chuirear stad air a' ghairm ghnìomhach làithreach no ma dhùnaidh tu am pop-up, gluaisidh tu chun an ath nì a tha a' feitheamh.
- Còdachadh is de-chòdachadh: bidh `js/codec.js` a' caitheamh a-rithist `challengeDecode` agus `clickEncode` a chaidh a-mach bho `@i18n.site/icode`; gheibhear co-chomharran gu dìreach mar array de àireamhan.

## Constantan roghainnean (`[[key, value], ...]`)

- `CAP_PATH`: Slighe no seòladh `POST` airson frèam dùbhlan a ghlacadh, àbhaisteach `/captcha`.
- `CAP_CHALLENGE`: Frèam dùbhlan dhìreach `Uint8Array` a ghabhas ro-luchdachadh; ma dh'fheumas mi-parsaig, tillidh e gu fèin-obrachail gu `CAP_PATH`.
- `CAP_DOM`: Nod sàbhailidh roghnach airson am pop-up a chur na àite.
- `CAP_SIGNAL`: `AbortSignal` roghnach; nuair a chuirear stad air, dùnaidh e am pop-up agus cuiridh e stad air iarrtasan a tha air an rathad fhathast.
- `CAP_DONE`: Call-back roghnach airson crìochnachadh, a bhrosnaichidh às deidh sealladh an staid soirbheachais a chrìochnachadh.
- `SOLVER_FN` / `SOLVER_ABORT`: Constantan suidseachaidh airson an t-sreath a thilleas `captchaSolver()`.
