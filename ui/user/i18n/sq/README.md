# Gjendja e hyrjes dhe regjistrimi i plugin-eve

`user` është infrastrukturë skripti e pastër, pa ndërfaqe dhe pa stile, e përbashkët për [Auth](../Auth/) dhe komponentët e ndryshëm të hyrjes me plugin ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) për gjendjen e llogarisë, difuzimin mes skedëve dhe konstantat e protokollit.

## Gjendja globale dhe interfasa e seancës

- `USER_ID`：ID-ja e përdoruesit të hyrë aktual, `0` kur nuk është i hyrë
- `USER`：vargu rreshtësh të përdoruesit aktual `[uid, name, state, via, account?, avatar?]`, `null` kur nuk është i hyrë
- `USER_LI`：kopje e listës së llogarive lokale
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`：lidh interfasën e pasqyrës së llogarisë
- `onAuth(renderUser, showError?)`：shkruan ndryshimet e llogarisë; abonimi i parë shkakton menjëherë një kërkesë dhe riprodhon kopjen më të re
- `authRefresh()`：përditëson kopjen aktuale të llogarisë dhe njofton skedat e të njëjtës origjinë
- `setBroadcast(name)`：aktivizon ose çaktivizon njoftimet e pavlefësimit mes skedëve me `BroadcastChannel`
- `use(...plugin_li)`：regjistron ose zëvendëson plugin-in sipas ID-së së plugin-it, kthen funksion pastrimi që shkrijo vetëm regjistrimin e vet
- `pluginLi()` / `onPlugin(fn)`：lexon ose abon listën e plugin-ve aktualisht të regjistruar
- `sessionNew(onState?)`：krijon një seancë dhe një instancë regjистри plugin-esh plotësisht të izoluar, për skenarë demonstrimi dhe shumë-instancë

## Konstantat e protokollit

Të gjithë kodet e gjendjes, numrat e mënyrave dhe konstantet e indekseve të vargut importohen në mënyrë të përbashkët nga `./ui/user/_.js`, duke përdorur komunikim me varga tuple të pastër, pa interfasë objektiv:

- Rezultatet dhe gjendjet: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Mënyrat dhe numrat e plugin-ve: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Llojet e plugin-ve: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indekset e rreshtit të llogarisë: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
