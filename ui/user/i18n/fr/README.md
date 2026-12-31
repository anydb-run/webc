# État de connexion et enregistrement des plugins

`user` est une infrastructure script pure, sans interface ni style, partagée par [Auth](../Auth/) et les composants de connexion interchangeables ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) pour l'état du compte, la diffusion inter-onglets et les constantes de protocole.

## État global et interface de session

- `USER_ID` : identifiant de l'utilisateur connecté ; vaut `0` en l'absence de connexion.
- `USER` : tableau de l'utilisateur courant `[uid, name, state, via, account?, avatar?]` ; vaut `null` en l'absence de connexion.
- `USER_LI` : instantané de la liste des comptes locaux.
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` : lie l'interface backend de gestion des comptes.
- `onAuth(renderUser, showError?)` : s'abonne aux changements de compte ; la première souscription déclenche immédiatement une requête et rejoue le dernier instantané.
- `authRefresh()` : actualise l'instantané du compte courant et notifie les onglets de même origine.
- `setBroadcast(name)` : active ou désactive la notification d'invalidation inter-onglets via `BroadcastChannel`.
- `use(...plugin_li)` : enregistre ou remplace un plugin selon son ID ; renvoie une fonction de nettoyage qui ne désenregistre que cette inscription.
- `pluginLi()` / `onPlugin(fn)` : lit ou s'abonne à la liste des plugins actuellement enregistrés.
- `sessionNew(onState?)` : crée une instance de session et d'enregistrement de plugins complètement isolée, destinée aux démonstrations et aux scénarios multi-instances.

## Constantes de protocole

Toutes les constantes relatives aux codes d'état, aux numéros de mode et aux indices de tableau sont importées depuis `./ui/user/_.js` ; la communication repose sur des tuples de tableaux purs, sans interface objet :

- Résultats et états : `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Numéros de mode et de plugin : `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Types de plugins : `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indices de la ligne compte : `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
