# Estat d'inici de sessió i registre de complements

`user` és una infraestructura de script pura, sense interfície ni estil, compartida per [Auth](../Auth/) i els diversos components d'inici de sessió endollables ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) per gestionar l'estat compartit del compte, l'ampliació entre pestanyes i les constants de protocol.

## Estat global i interfície de sessió

- `USER_ID`: ID de l'usuari actualment connectat; si no hi ha sessió, el valor és `0`
- `USER`: array amb la fila de l'usuari actual `[uid, name, state, via, account?, avatar?]`; si no hi ha sessió, el valor és `null`
- `USER_LI`: instantània de la llista de comptes local
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: enllaça la interfície de backend de comptes
- `onAuth(renderUser, showError?)`: subscriu als canvis de compte; la primera subscripció dispara immediatament una consulta i reprodueix la darrera instantània
- `authRefresh()`: actualitza la instantània del compte actual i notifica les pestanyes de la mateixa origen
- `setBroadcast(name)`: activa o desactiva les notificacions d'expiració entre pestanyes mitjançant `BroadcastChannel`
- `use(...plugin_li)`: registra o substitueix complements segons el seu ID; retorna una funció de neteja que només anul·la el registre efectuat per aquesta crida
- `pluginLi()` / `onPlugin(fn)`: llegeix o subscriu a la llista actual de complements registrats
- `sessionNew(onState?)`: crea una instància de sessió i de registre de complements completament aïllada, destinada a demostracions i escenaris de múltiples instàncies

## Constants de protocol

Totes les constants de codis d'estat, identificadors de modes i índexs d'array s'importen uniformement des de `./ui/user/_.js`; la comunicació es fa exclusivament amb tuples d'arrays, sense interfícies d'objectes:

- Resultats i estats: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Modes i identificadors de complements: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Tipus de complement: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Índexs de la fila de compte: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
