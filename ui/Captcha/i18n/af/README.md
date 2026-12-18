# Meerronde binêre klik-verifikasiekode

’n Klies-verifikasiekomponent gebaseer op die `@i18n.site/icode`-binêre-koderingsprotokol, met ingeboude `POST /captcha`-uitdagingverkryging, op-die-plak-herverversing by mislukking, werklike-taalskakeling tussen verskeie tale en ’n FIFO-opeenvolgende pop-up-wagry, wat aanpas by die `hix`-raamwerk se kantbediener-verifikasie-middelware en aktiewe `reqCap`-verifikasie.

- Montering: `Captcha(dom, onSubmit, opt_li?)` gee die de-monteringsfunksie terug. Verkry die `Challenge`-raam deur ’n `POST`-versoek na `CAP_PATH` (standaard `/captcha`); nadat die klik voltooi is, kodeer dit `(Seed, Vec<(u16, u16)>)` en roep `onSubmit(frame, signal)` aan: wanneer `Uint8Array` teruggegee word, word die uitdaging op die plek herverfris; wanneer `false` teruggegee word, word die uitdaging weer verkry; wanneer `true` of `undefined` teruggegee word, gaan dit na die voltooidetoestand en aktiveer dit `CAP_DONE`
- Pop-up: `captchaOpen(onSubmit, opt_li?)` voer die verifikasie binne ’n glaspop-up uit en stuur `onSubmit` deur; by voltooiing gee dit `true` terug; by sluiting van die pop-up of buitena `CAP_SIGNAL`-beëindiging gee dit `undefined` terug
- Integrasie: `captchaSolver(opt_li?)` gee `[handler, abort]` terug, ’n FIFO-opeenvolgende pop-upverwerker; `captchaSolve` is die standaardgeval en kan direk aan `netConf([[NET_ON_CAPTCHA, captchaSolve]])` oorgedra word. Wanneer verskeie verifikasieverzoekies gelyktydig geaktiveer word, word pop-ups een vir een volgens die FIFO-volgorde vertoon; wanneer ’n oproep wat in die wagry wag deur `AbortSignal` beëindig word, verlaat dit onmiddellik sonder om die huidige pop-up te onderbreek; die beëindiging van die huidige aktiewe oproep of die sluiting van die pop-up skakel oor na die volgende wagende item
- Kodering en ontkodering: `js/codec.js` hergebruik `@i18n.site/icode` se `challengeDecode`- en `clickEncode`-eksporte; koördinate word direk as ’n getalarray oorgedra

## Opsiekonstantes (`[[sleutel, waarde], ...]`)

- `CAP_PATH`: Die `POST`-pad of adres om die uitdagingraam te verkry, standaard `/captcha`
- `CAP_CHALLENGE`: ’n Opsionele voorafgelaaide binêre uitdagingraam as `Uint8Array`; indien ontleding misluk, val dit outomaties terug na `CAP_PATH`
- `CAP_DOM`: ’n Opsionele houer-knooppunt waarvoor die pop-up gemonteer word
- `CAP_SIGNAL`: ’n Opsionele `AbortSignal`; wanneer dit beëindig word, sluit dit die pop-up en kanselleer dit enige onderweg-versoek
- `CAP_DONE`: ’n Opsionele voltooiingsaanroep wat geaktiveer word nadat die suksesstatus vertoon is
- `SOLVER_FN` / `SOLVER_ABORT`: Konstantes vir die indekse van die tuple wat deur `captchaSolver()` teruggegee word
