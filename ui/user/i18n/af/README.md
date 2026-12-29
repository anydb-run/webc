# Inlogstatus en pluginregistrasie

`user` is 'n skermlose, styllose suiwer skriptinfrastruktuur wat deur [Auth](../Auth/) en die verskillende insteekbare inlogkomponente ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) gedeel word om rekeningstatus, oortabblad-uitsending en protokolkonstantes te deel.

## Globale status en sessie-koppelvlakke

- `USER_ID`: Die ID van die tans ingelogde gebruiker; wanneer niemand ingelog is nie, is dit `0`
- `USER`: Die tans se gebruikerry as 'n array `[uid, name, state, via, account?, avatar?]`; wanneer niemand ingelog is nie, is dit `null`
- `USER_LI`: 'n Oomblikopname van die plaaslike rekeninglys
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Bind die rekening se agterkant-koppelvlakke
- `onAuth(renderUser, showError?)`: Teken in op rekeningveranderings; die eerste intekening veroorsaak onmiddellik 'n navraag en speel die nuutste oomblikopname af
- `authRefresh()`: Ververs die tans se rekening-oomblikopname en stel dieselfde-oorsprong-oortabblaaie in kennis
- `setBroadcast(name)`: Skakel `BroadcastChannel`-kennisgewings oor oortabblad-verval aan of af
- `use(...plugin_li)`: Registreer of vervang 'n plugin volgens plugin-ID, en gee 'n opruimfunksie terug wat slegs daardie een registrasie self deregistreer
- `pluginLi()` / `onPlugin(fn)`: Lees of teken in op die lys van tans geregistreerde plugins
- `sessionNew(onState?)`: Skep 'n heeltemal geïsoleerde sessie- en pluginregistrasie-instansie vir demonstrasies en multi-instansie-scenario's

## Protokolkonstantes

Alle statuskodes, modusnommers en array-indekskonstantes word eenvormig vanuit `./ui/user/_.js` ingevoer; kommunikasie geskied met suiwer array-tuples, sonder objek-koppelvlakke:

- Resultate en statusse: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Modusse en pluginnommers: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugintipes: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Rekeningry-indekse: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
