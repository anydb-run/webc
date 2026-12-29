# Pieslēgšanās statuss un spraudņu reģistrācija

`user` ir bezsaskarnes, bezstila tīra skriptu infrastruktūra, ko [Auth](../Auth/) un katrs spraudņveidīgais pieslēgšanās komponents ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) izmanto, lai koplietotu konta statusu, starpcilņu raidīšanu un protokola konstantes.

## Globālais statuss un sesijas saskarne

- `USER_ID`: pašreizējā pieslēgtā lietotāja ID, nepieslēgtajā gadījumā — `0`
- `USER`: pašreizējā lietotāja rindas masīvs `[uid, name, state, via, account?, avatar?]`, nepieslēgtajā gadījumā — `null`
- `USER_LI`: šī ierīces kontu saraksta momentuzņēmums
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: piesaista konta aizmugresgalu saskarni
- `onAuth(renderUser, showError?)`: abonē konta izmaiņas; pirmajā abonēšanā nekavējoties izraisa vaicājumu un atskaņo jaunāko momentuzņēmumu
- `authRefresh()`: atjaunina pašreizējā konta momentuzņēmumu un paziņo tās pašas izcelsmes cilnēm
- `setBroadcast(name)`: ieslēdz vai izslēdz `BroadcastChannel` starpcilņu nederības paziņojumus
- `use(...plugin_li)`: reģistrē vai aizstāj spraudni pēc tā ID, atgriežot tīrīšanas funkciju, kas atceļ tikai šo konkrēto reģistrāciju
- `pluginLi()` / `onPlugin(fn)`: izlasa vai abonē pašlaik reģistrēto spraudņu sarakstu
- `sessionNew(onState?)`: izveido pilnīgi izolētu sesiju un spraudņu reģistrācijas instanci demonstrācijām un vairāku instanču scenārijiem

## Protokola konstantes

Visi statusa kodi, režīmu numuri un masīvu indeksu konstantes tiek importēti no `./ui/user/_.js`; tiek izmantota tīra masīvu kārbiņu komunikācija bez objektu saskarnēm:

- Rezultāti un statusi: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Režīmi un spraudņu numuri: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Spraudņu veidi: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Konta rindas indeksi: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
