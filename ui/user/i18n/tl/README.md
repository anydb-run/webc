# Status ng Pag-log In at Pagpaparehistro ng Plugin

`user` ay isang purong script infrastructure na walang interface at style, na pinagsasaluhan ng [Auth](../Auth/) at ng iba't ibang naka-plug-in na bahagi ng pag-log in ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) para sa pagbabahagi ng status ng account, pag-broadcast sa pagitan ng mga tab, at mga constant ng protocol.

## Global na Status at Interface ng Session

- `USER_ID`: ID ng kasalukuyang naka-log in na user; `0` kung hindi pa naka-log in
- `USER`: array ng linya ng kasalukuyang user na `[uid, name, state, via, account?, avatar?]`; `null` kung hindi pa naka-log in
- `USER_LI`: snapshot ng listahan ng account sa lokal na makina
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: i-bind ang backend interface ng account
- `onAuth(renderUser, showError?)`: mag-subscribe sa mga pagbabago sa account; sa unang subscription, agad na magti-trigger ng query at i-replay ang pinakabagong snapshot
- `authRefresh()`: i-refresh ang snapshot ng kasalukuyang account at ipaalam sa mga tab na nasa parehong origin
- `setBroadcast(name)`: i-enable o i-disable ang `BroadcastChannel` para sa cross-tab na abiso ng pag-expire
- `use(...plugin_li)`: irehistro o palitan ang plugin ayon sa ID nito; ibabalik ang cleanup function na nagde-de-register lamang sa sarili nitong registration
- `pluginLi()` / `onPlugin(fn)`: basahin o mag-subscribe sa kasalukuyang listahan ng mga naka-rehistrong plugin
- `sessionNew(onState?)`: lumikha ng isang ganap na hiwalay na session at instance ng pagpaparehistro ng plugin, para sa paggamit sa mga demo at multi-instance na sitwasyon

## Mga Constant ng Protocol

Ang lahat ng status code, numero ng mode, at constant ng array index ay iisang i-import mula sa `./ui/user/_.js`; gumagamit ng purong komunikasyon sa pamamagitan ng array tuple, walang object interface:

- Mga resulta at status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Mga mode at numero ng plugin: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Mga uri ng plugin: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Mga index ng linya ng account: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
