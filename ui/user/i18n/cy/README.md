# Cyflwr Mewngofnodi a Chofrestru Plwgin

`user` yw infrastrwyth sgript pur heb ryngwyneb nac arddull, sy'n caniatáu i [Auth](../Auth/) a chydrannau mewngofnodi plugadwy ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) rhannu cyflwr cyfrif, mewnblygu rhwng tabiau a chysonion protocol.

## Cyflwr Cyffredinol a Rhyngwyneb Sesiwn

- `USER_ID`: ID y defnyddiwr mewngofrestodedig cyfredol, `0` pan nad oes mewngofnodi
- `USER`: gweithredyn llinell y defnyddiwr cyfredol `[uid, name, state, via, account?, avatar?]`, `null` pan nad oes mewngofnodi
- `USER_LI`: snap-shot rhestr cyfrifau lleol
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: cysylltu rhyngwyneb cefn pen cyfrif
- `onAuth(renderUser, showError?)`: cofrestru at newidiadau cyfrif; ar y cofrestru cyntaf, triggio ymholiad ar unwaith a chyflwyno'r snap-shot diweddaraf
- `authRefresh()`: adnewyddu snap-shot cyfrif cyfredol a gwybodegu tabiau un tarddiad
- `setBroadcast(name)`: galluogi neu ddiffallen hysbysiad difyluo rhwng tabiau `BroadcastChannel`
- `use(...plugin_li)`: cofrestru neu ddisodli plwgin yn ôl ID plwgin, yn dychwelyd ffwythiant glanio sy'n canslo cofrestru ei hun yn unig
- `pluginLi()` / `onPlugin(fn)`: darllen neu gofrestru at rhestr plwginiau wedi'u cofrestru ar hynny
- `sessionNew(onState?)`: creadu sesiwn a gweithredd cofrestru plwgin gwbl unigol, ar gyfer arddangos a sawl gweithredd

## Cysonion Protocol

Mae pob cod cyflwr, rhif mod a chysonion indecs gweithredyn yn cael eu mewnforio o `./ui/user/_.js`, gan ddefnyddio cyfathrebu tublegau gweithredyn pur, heb rhyngwyneb gwrthrych:

- Canlyniadau a chyflyrau: `NOT_REGISTERED`（-1）, `REJECTED`（0）, `ACCEPTED`（1）, `EXITED`（0）, `SIGNIN`（1）, `CURRENT`（2）
- Modiau a rhifau plwgin: `EMAIL`（1）, `SIGNUP`（2）, `RESET`（3）, `SMS`（4）, `PHONE`（5）, `PROVIDER`（6）, `MANAGE`（7）, `ACCOUNT`（8）
- Mathau plwgin: `PLUG_CHANNEL`（1）, `PLUG_OAUTH`（2）, `PLUG_ACCOUNT`（3）
- Rhifau llinell cyfrif: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
