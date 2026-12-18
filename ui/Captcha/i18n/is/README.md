# Fjölumferðar tvíundar-smellauðkenningar

Smella-vottunarhluti byggður á tvíundarkóðunarsamningnum `@i18n.site/icode`, með innbyggðri `POST /captcha`-áskorunarhleðslu, endurnýjun á staðnum við mistök, rauntímaskipti á milli tungumála og FIFO-röð poppglugga í röð. Hún styður vottunarmillibitahugbúnað `hix`-rammans á netþjóni og virka vottun með `reqCap`.

- Festing: `Captcha(dom, onSubmit, opt_li?)` skilar afritunarfalli. Með `POST`-beiðni er `Challenge`-rammi sóttur frá `CAP_PATH` (sjálfgefið `/captcha`); eftir að smelli lýkur er `(Seed, Vec<(u16, u16)>)` kóðað og sent til `onSubmit(frame, signal)`: ef `Uint8Array` skilar aftur er áskorunin endurnýjuð á staðnum, ef `false` skilar aftur er áskorunin sótt að nýju, og ef `true` eða `undefined` skilar aftur fer staðan yfir í lokið ástand og `CAP_DONE` virkjast.
- Poppgluggi: `captchaOpen(onSubmit, opt_li?)` keyrir vottunina í glerpoppglugga og miðlar `onSubmit` áfram; við lok skilar hún `true`, en ef glugginn er lokaður eða `CAP_SIGNAL` úti stöðvar hana skilar hún `undefined`.
- Samþætting: `captchaSolver(opt_li?)` skilar `[handler, abort]` FIFO-röð poppgluggameðhöndlurum; `captchaSolve` er sjálfgefið dæmi og má færa beint inn í `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Þegar fleiri vottunarbeiðnir eru ræstar samtímis eru poppgluggarnir opnaðir einn af öðrum í þeirri röð sem þær bárust; ef beiðni í röðinni er stöðvuð með `AbortSignal` hættir hún þegar í stað án þess að trufla núverandi poppglugga. Ef núverandi virk beiðni er stöðvuð eða glugginn lokað er farið strax yfir í næstu beiðni.
- Kóðun og afkóðun: `js/codec.js` endurnýtir `challengeDecode` og `clickEncode` sem `@i18n.site/icode` útflýtur, og hnitin eru send beint sem töluröð.

## Fastar fyrir valkosti (`[[lykill, gildi], ...]`)

- `CAP_PATH`: `POST`-slóð eða -heimild til að sækja áskorunarramma, sjálfgefið `/captcha`.
- `CAP_CHALLENGE`: Valfrjálsur, fyrirfram hlaðinn tvíundar-`Uint8Array`-áskorunarrammi; ef greining tekst ekki er sjálfkrafa farið aftur til `CAP_PATH`.
- `CAP_DOM`: Valfrjálsur hnútur sem poppglugginn er festur við.
- `CAP_SIGNAL`: Valfrjáls `AbortSignal`; þegar stöðvun berst er poppglugginn lokaður og beiðnir sem eru í vinnslu aflýstar.
- `CAP_DONE`: Valfrjáls lokaáheyrn sem virkjast þegar lofunarstaðan er sýnd og sýningin er lokið.
- `SOLVER_FN` / `SOLVER_ABORT`: Fastar fyrir vísitölur í pörunni sem `captchaSolver()` skilar.
