# Stav prihlásenia a registrácia doplnkov

`user` je bezrozhranňová, bezštýlová skriptovacia infraštruktúra, ktorú [Auth](../Auth/) a jednotlivé modulárne komponenty prihlásenia ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) spoločne využívajú na zdieľanie stavu účtu, vysielanie medzi kartami a protokolové konštanty.

## Globálny stav a rozhrania relácie

- `USER_ID`: ID aktuálne prihláseného používateľa; pri neprihlásení má hodnotu `0`
- `USER`: pole s údajmi o aktuálnom používateľovi `[uid, name, state, via, account?, avatar?]`; pri neprihlásení má hodnotu `null`
- `USER_LI`: momentálny snímok zoznamu miestnych účtov
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: viaže rozhranie backendu pre správu účtov
- `onAuth(renderUser, showError?)`: odoberá zmeny stavu účtu; pri prvom odoberaní okamžite spustí dopyt a prehrá najnovší snímok
- `authRefresh()`: obnoví momentálny snímok aktuálneho účtu a upozorní karty z rovnakého pôvodu
- `setBroadcast(name)`: zapne alebo vypne upozornenia na zneplatnenie cez `BroadcastChannel` medzi kartami
- `use(...plugin_li)`: zaregistruje alebo nahradí doplnok podľa jeho ID; vráti čistiacu funkciu, ktorá odregistrováva iba túto konkrétnu registráciu
- `pluginLi()` / `onPlugin(fn)`: načíta alebo odoberá aktuálny zoznam zaregistrovaných doplnkov
- `sessionNew(onState?)`: vytvorí úplne izolovanú reláciu a inštanciu registrácie doplnkov určenú na demonštrácie a scenáre s viacerými inštanciami

## Protokolové konštanty

Všetky konštanty stavových kódov, čísel režimov a indexov polí sa importujú jednotne zo `./ui/user/_.js`; komunikuje sa výlučne pomocou polí a n-tíc, bez objektových rozhraní:

- Výsledky a stavy: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Čísla režimov a doplnkov: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Druhy doplnkov: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indexy polí údajov o účte: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
