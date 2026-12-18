# Meerdelige binaire klik-captcha

Een klik-verificatiecomponent gebaseerd op het binaire coderingsprotocol van `@i18n.site/icode`, met ingebouwde `POST /captcha`-uitdagingsophaling, herladen op dezelfde locatie na een mislukking, real-time meertalige schakeling en een FIFO-seriële pop-upwachtrij; compatibel met de server-side verificatiemiddleware van het `hix`-framework en de actieve verificatie van `reqCap`.

- Mounten: `Captcha(dom, onSubmit, opt_li?)` geeft een de-mountfunctie terug. Via een `POST`-verzoek naar `CAP_PATH` (standaard `/captcha`) wordt het `Challenge`-frame opgehaald; na voltooiing van de klik wordt `(Seed, Vec<(u16, u16)>)` gecodeerd en `onSubmit(frame, signal)` aangeroepen: bij retour van `Uint8Array` wordt de uitdaging op dezelfde locatie vernieuwd, bij retour van `false` wordt de uitdaging opnieuw opgehaald, bij retour van `true` of `undefined` wordt de voltooiingsstatus aangenomen en wordt `CAP_DONE` geactiveerd
- Pop-upvenster: `captchaOpen(onSubmit, opt_li?)` voert de verificatie uit in een glazen pop-upvenster en geeft `onSubmit` door; bij voltooiing wordt `true` geretourneerd, bij sluiten van het venster of onderbreking door een externe `CAP_SIGNAL` wordt `undefined` geretourneerd
- Integratie: `captchaSolver(opt_li?)` geeft een FIFO-seriële pop-upverwerker `[handler, abort]` terug; `captchaSolve` is het standaardvoorbeeld en kan rechtstreeks worden doorgegeven aan `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Bij gelijktijdige activering van meerdere verificatieverzoeken worden de pop-upvensters één voor één geopend in eerstgekomen-eerstbediend-volgorde; als een wachtende oproep in de wachtrij wordt onderbroken door een `AbortSignal`, treedt deze onmiddellijk uit zonder het huidige pop-upvenster te verstoren; het onderbreken van de huidige actieve oproep of het sluiten van het venster schakelt over op het volgende wachtende item
- Codering/decodering: `js/codec.js` hergebruikt `challengeDecode` en `clickEncode` geëxporteerd door `@i18n.site/icode`; coördinaten worden rechtstreeks als getallenarray doorgegeven

## Optieconstanten (`[[sleutel, waarde], ...]`)

- `CAP_PATH`: Het `POST`-pad of adres voor het ophalen van het uitdagingframe, standaard `/captcha`
- `CAP_CHALLENGE`: Optionele vooraf geladen binaire uitdagingframe als `Uint8Array`; bij een parseerfout wordt automatisch teruggevallen op `CAP_PATH`
- `CAP_DOM`: Optionele container-node voor het mounten van het pop-upvenster
- `CAP_SIGNAL`: Optionele `AbortSignal` die bij onderbreking het pop-upvenster sluit en lopende verzoeken annuleert
- `CAP_DONE`: Optionele voltooiingscallback die wordt geactiveerd nadat de successtatus is weergegeven
- `SOLVER_FN` / `SOLVER_ABORT`: Constanten voor de tuple-indexen die door `captchaSolver()` worden geretourneerd
