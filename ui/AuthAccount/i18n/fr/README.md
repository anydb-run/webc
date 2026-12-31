# Plugin de gestion multi-comptes

Plugin indépendant de liste et de commutation de comptes destiné à [Auth](../Auth/). En l'absence d'enregistrement, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) et [Scroll](../Scroll/) ne sont pas chargés.

## Utilisation

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Le paramètre optionnel `renderAvatar(dom, avatar)` permet de personnaliser le rendu des avatars ; s'il est omis, [Avatar](../Avatar/) est utilisé par défaut.
- L'action de reconnecter un compte déjà déconnecté dans la liste est déterminée dynamiquement par les canaux actuellement enregistrés et les plugins tiers.
- Si ce plugin n'est pas enregistré, `Auth` passe directement au formulaire de connexion, sans afficher la liste des comptes ni le bouton de retour à la liste.
