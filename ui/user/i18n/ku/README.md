# Rewşa ketinê û qeydkirina pêvekan

`user` binesaziyeke skriptî ya bê-navber û bê-şêwe ye, ji bo [Auth](../Auth/) û pêkhateyên ketinê yên pêvekbar ([AuthMail](../AuthMail/)、[AuthSms](../AuthSms/)、[AuthOauth](../AuthOauth/)、[AuthAccount](../AuthAccount/)) rewşa hesabê, belavkirina di navbera taban de û sabîteyên protokolê parve dike.

## Rewşa giştî û navgîniya rûniştinê

- `USER_ID`：ID-ya bikarhênerê ketî; dema neketî be `0` e
- `USER`：Rêza bikarhênera niha `[uid, name, state, via, account?, avatar?]`; dema neketî be `null` e
- `USER_LI`：Wêneya kêliyê ya lîsteya hesabên vê makîneyê
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`：Girêdana navgîniya paşve ya hesabê
- `onAuth(renderUser, showError?)`：Guhertinên hesabê dişopîne; di guhertina yekem de yekser lêpirsînê dike û wêneya kêliyê ya herî nû ji nû ve pêşkêş dike
- `authRefresh()`：Wêneya kêliyê ya hesabê niha nû dike û tabên heman çavkaniyê agahdar dike
- `setBroadcast(name)`：Agahdariya bêbandorbûna di navbera taban de bi `BroadcastChannel` çalak an jî vemirîne
- `use(...plugin_li)`：Li gorî ID-ya pêvekê pêvekê qeyd dike an biguherîne; fonksiyoneke paqijkirinê vedigere ku tenê qeydkirina xwe betal dike
- `pluginLi()` / `onPlugin(fn)`：Lîsteya pêvekan ên niha qeydkirî dixwîne an dişopîne
- `sessionNew(onState?)`：Rûniştinek û nimûneyeke qeydkirina pêvekan a bi temamî veqetandî diafirîne, ji bo nîşandan û senaryoyên pir-nimûneyî

## Sabîteyên protokolê

Sembolekên hemû kodên rewşê, hejmarên modê û indeksên rêzikan bi yekîtiyê ji `./ui/user/_.js` tên importkirin; têkiliya tenê bi rêzikên rêzikan tê kirin û tu navgîniya objeyan tune ye:

- Encam û rewş：`NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Mod û hejmarên pêvekan：`EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Cureyên pêvekan：`PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indeksên rêzên hesabê：`U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
