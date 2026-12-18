# Ouvrir automatiquement la boîte de dialogue de connexion lorsque le RPC nécessite une session

Exécutez `webc add Auth.hix` pour installer [Auth](https://webc.site/zh/ui/Auth) et l'adaptateur RPC. Si le site a déjà appelé [api.init(url)](https://webc.site/zh/ui/api), il suffit d'initialiser la gestion des comptes et de choisir le mode de connexion, sans relier à nouveau la fenêtre contextuelle.

## Intégration indépendante

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valeurs renvoyées par l'interface des comptes

L'adaptateur utilise directement [l'interface des comptes d'Auth](https://webc.site/zh/ui/Auth). Lors de l'intégration du RPC généré, voici les résultats renvoyés par chaque fonction en cas de succès.

- `accountLi()` renvoie un tableau composé de `[uid, name, state, method, account?, avatar?]` ; une liste vide renvoie `[]`. Pour un compte tiers, `method` correspond à l'ID de la plateforme, dont le nom est traduit côté front-end. Le champ facultatif `avatar` est l'URL de l'avatar.
- `loginEmail(email, password)` et `switchAccount(uid)` renvoient `[uid, name]`. La connexion par mot de passe mobile, par SMS et les connexions tierces utilisent également ce format.
- `signout(uid)`, `signoutAll()` et `forget(uid)` renvoient `ACCEPTED` (1). Un refus renvoie `REJECTED` (0) ; si le compte n'est pas enregistré à la connexion, renvoie `NOT_REGISTERED` (-1). En cas d'exception sur la requête, elle est levée directement.

## Fenêtre contextuelle de connexion et requête d'origine

- `authHix()` lie `authDialog` au RPC. Pour une fenêtre contextuelle personnalisée, appelez `init(dialog)` ; les deux méthodes renvoient une fonction de désabonnement.
- `dialog()` renvoie `[result, close]`. En cas de connexion réussie, `await result` renvoie `[uid, name]` ; en cas de fermeture, renvoie `false`. `close()` ne fait que fermer l'interface ; la connexion déjà soumise continue de s'exécuter.
- Lors de la réception de `NeedSignin`, les requêtes concourantes partagent une seule fenêtre contextuelle. Chaque requête échoue néanmoins avec son état initial ; après une connexion réussie, la logique métier décide s'il faut réessayer. Si la gestion des comptes n'est pas initialisée, aucune fenêtre contextuelle n'est affichée.
- En basculant de site, appelez `offDialog()` pour fermer la fenêtre contextuelle et désabonner la liaison, puis `offEmail()`, `offAccounts()` et `offRpc()` pour libérer les autres configurations.
