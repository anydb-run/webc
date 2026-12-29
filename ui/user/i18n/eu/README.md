# Saio-hartze-egoera eta pluginen erregistroa

`user` interfazearik eta estiloik gabeko script-infrastrukturaren oinarri purua da, [Auth](../Auth/) eta saio-hartze osagarriek ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) kontu-egoera, orri arteko zabalkuntza eta protokolo-konstanteak partekatzeko.

## Egoera globala eta saioaren interfazea

- `USER_ID`: unean saioa hartzen ari den erabiltzailearen IDa; saiorik gabe, `0` da.
- `USER`: uneko erabiltzailearen ilar-marra `[uid, name, state, via, account?, avatar?]`; saiorik gabe, `null` da.
- `USER_LI`: bertako kontu-zerrendaren instantzia
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: kontuaren atzeko interfazea lotzen du.
- `onAuth(renderUser, showError?)`: kontu-aldaketak harpidetzen ditu; lehen harpidetetan, bilaketa berehala abiarazten du eta azken instantzia erreproduzitzen du.
- `authRefresh()`: uneko kontuaren instantzia freskatzen du eta jatorri bereko orriei jakinarazten die.
- `setBroadcast(name)`: `BroadcastChannel` bidezko orri arteko baliogabetze-jakinarazpena aktibatzen edo desaktibatzen du.
- `use(...plugin_li)`: pluginak erregistratzen edo ordezten ditu plugin-IDaren arabera; bere erregistroa bakarrik baliogabetzen duen garbitze-funtzioa itzultzen du.
- `pluginLi()` / `onPlugin(fn)`: unean erregistratutako plugin-zerrenda irakurtzen edo harpidetzen du.
- `sessionNew(onState?)`: erabat isolatutako saioa eta plugin-erregistroaren instantzia sortzen du, erakustapen eta multientitateko eszenategietarako.

## Protokolo-konstanteak

Egoera-kode, modu-zenbaki eta ilara-indize guztietako konstanteak `./ui/user/_.js` fitxetik inportatzen dira; zerrenda-txismen bidezko komunikazio purua erabiltzen da, objektu-interfazerik gabe:

- Emaitzak eta egoerak: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Moduak eta plugin-zenbakiak: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugin motak: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Kontu-ilararen indizeak: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
