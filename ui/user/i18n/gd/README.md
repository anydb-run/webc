# Staid chlàraidh-inntrigidh agus clàradh phlugan

`user` 's e bun-structar sgrioptach gun eadar-aghaidh no stoidhle, a chuireas [Auth](../Auth/) agus na co-phàirtean clàraidh-inntrigidh a ghabhas plugadh a-steach（[AuthMail](../AuthMail/)、[AuthSms](../AuthSms/)、[AuthOauth](../AuthOauth/)、[AuthAccount](../AuthAccount/)）air co-roinn staid chunntais, craoladh thar tabaichean agus cunbhalan pròtacail.

## Staid choitcheann agus eadar-aghaidh seisein

- `USER_ID`: ID an neach-cleachdaidh a tha clàraichte a-nis; nuair nach eil duine clàraichte, 's e `0` a th' ann
- `USER`: Array le rian an neach-cleachdaidh làithreach `[uid, name, state, via, account?, avatar?]`; nuair nach eil duine clàraichte, 's e `null` a th' ann
- `USER_LI`: Sleamhnag de liosta nan cunntasan air an inneal seo
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Eadar-aghaidh cùl-taice airson cunntasan a cheangal
- `onAuth(renderUser, showError?)`: Fo-sgrìobhaidh gu atharrachaidhean cunntais; nuair a thèid fo-sgrìobhadh airson a' chiad uair, cuiridh e fiosrachadh an luirg air bhog sa bhad agus ath-chraolaidh e an sleamhnag as ùire
- `authRefresh()`: Ùraichidh e sleamhnag a' chunntais làithreach agus cuiridh e fios gu tabaichean den aon thùs
- `setBroadcast(name)`: Cuiridh e air dòigh no cuiridh e dheth `BroadcastChannel` airson fiosrachadh neo-dhligheachd thar tabaichean
- `use(...plugin_li)`: Clàraichidh e no cuiridh e àite plugan a rèir ID a' phlugain; tilleadhaidh e gnìomh glanaidh a dhì-cheanglas dìreach an clàradh sin fhèin
- `pluginLi()` / `onPlugin(fn)`: Leughaidh e no fo-sgrìobhaidh e do liosta nam plugan a tha clàraichte an-dràsta
- `sessionNew(onState?)`: Cruthaichidh e seisein agus clàr plugan gu tur sgarraichte, airson taisbeanaidhean agus suidheachaidhean ioma-shuidheachaidh

## Cunbhalan pròtacail

Thathar a' toirt a-steach a h-uile cunbhalan còdan-staid, àireamhan modh agus ìrean-sarraigh array bho `./ui/user/_.js`; cleachdar conaltradh air bunait array-tuple a-mhàin, gun eadar-aghaidhean oibseact:

- Toraidhean agus staid: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Àireamhan modh agus plugan: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Seòrsaichean plugan: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Ìrean-sarraigh rian cunntais: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
