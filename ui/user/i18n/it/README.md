# Stato di accesso e registrazione dei plugin

`user` è un'infrastruttura di script puri, senza interfaccia né stili, condivisa da [Auth](../Auth/) e dai vari componenti di accesso plug-in ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) per la gestione dello stato dell'account, la diffusione cross-tab e le costanti di protocollo.

## Stato globale e interfacce di sessione

- `USER_ID`: ID dell'utente attualmente autenticato; se non autenticato, valore `0`
- `USER`: array riga dell'utente corrente `[uid, name, state, via, account?, avatar?]`; se non autenticato, valore `null`
- `USER_LI`: snapshot della lista account locale
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: collega le interfacce backend per la gestione degli account
- `onAuth(renderUser, showError?)`: si iscrive alle variazioni dell'account; alla prima iscrizione attiva immediatamente la query e riproduce l'ultima snapshot
- `authRefresh()`: aggiorna la snapshot dell'account corrente e notifica le tab della stessa origine
- `setBroadcast(name)`: abilita o disabilita le notifiche di invalidazione cross-tab tramite `BroadcastChannel`
- `use(...plugin_li)`: registra o sostituisce un plugin in base al suo ID; restituisce una funzione di pulizia che deregistra solo quella specifica registrazione
- `pluginLi()` / `onPlugin(fn)`: legge o si iscrive alla lista dei plugin attualmente registrati
- `sessionNew(onState?)`: crea un'istanza di sessione e di registrazione plugin completamente isolata, per scenari di demo e multi-istanza

## Costanti di protocollo

Tutti i codici di stato, i numeri di modalità e le costanti degli indici di array vengono importati da `./ui/user/_.js`; la comunicazione avviene tramite tuple di array puri, senza interfacce a oggetti:

- Risultati e stati: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Modalità e numeri plugin: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Tipi di plugin: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indici riga account: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
