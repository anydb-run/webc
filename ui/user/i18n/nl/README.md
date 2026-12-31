# Aanmeldstatus en plug-inregistratie

`user` is een headless, ongestijlde puur script-infrastructuur, die door [Auth](../Auth/) en de diverse uitwisselbare aanmeldcomponenten ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) wordt gedeeld voor accountstatus, cross-tabbroadcast en protocolconstanten.

## Globale status en sessie-interfaces

- `USER_ID`: id van de ingelogde gebruiker, `0` indien niet ingelogd
- `USER`: huidige gebruikersregel als array `[uid, name, state, via, account?, avatar?]`, `null` indien niet ingelogd
- `USER_LI`: momentopname van de lokale accountlijst
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: koppel de accountbackendinterfaces
- `onAuth(renderUser, showError?)`: abonneer op accountveranderingen; het eerste abonnement triggert onmiddellijk een query en speelt de nieuwste momentopname af
- `authRefresh()`: vernieuw de huidige accountmomentopname en stuur een kennisgeving naar tabbladen op dezelfde herkomst
- `setBroadcast(name)`: schakel `BroadcastChannel`-vervalkennisgevingen tussen tabbladen in of uit
- `use(...plugin_li)`: registreer of vervang een plug-in op plug-in-ID; geeft een opruimfunctie terug die alleen de eigen registratie ontregistreert
- `pluginLi()` / `onPlugin(fn)`: lees of abonneer op de huidig geregistreerde plug-inlijst
- `sessionNew(onState?)`: creëer een volledig geïsoleerde sessie en plug-inregistratie-instantie, voor demonstratie- en multi-instantiescenario's

## Protocolconstanten

Alle statuscodes, modenummers en arrayindexconstanten worden uniform geïmporteerd vanuit `./ui/user/_.js`, met puur arraytupelcommunicatie, geen objectinterfaces:

- Resultaten en statussen: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Modi en plug-innummers: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Plug-in-types: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Accountregel-indexen: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
