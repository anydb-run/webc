# Modules de connexion et de gestion des comptes interchangeables

`Auth` gère les fenêtres contextuelles et l'orchestration intégrée des processus de connexion, d'inscription et de réinitialisation du mot de passe, sans inclure lui-même aucun canal spécifique, plateforme tierce ou implémentation de liste de comptes. La gestion d'état, la diffusion et les constantes de protocole se trouvent dans le module de script pur [user](../user/) ; les fonctionnalités spécifiques sont enregistrées à la demande via `use(...)` :

- [AuthAccount](../AuthAccount/) : liste de comptes multiples, bascule, déconnexion et suppression
- [AuthMail](../AuthMail/) : connexion par mot de passe e-mail, inscription et réinitialisation du mot de passe
- [AuthSms](../AuthSms/) : connexion par mot de passe mobile, connexion par code de vérification SMS, inscription et réinitialisation du mot de passe
- [AuthOauth](../AuthOauth/) : connexion par autorisation de compte tiers

## Chargement et basculement

- À l'ouverture, les comptes et l'interface de chargement sont lus en parallèle. Si un instantané de compte existe déjà, le système accède directement à l'étape correspondante.
- La barre d'onglets, les sous-menus et les champs de saisie de l'étape actuelle sont chargés en parallèle, en partageant le même [Load](../Load/). Lors du changement de mode de connexion, la barre d'onglets déjà chargée reste opérationnelle ; les résultats tardifs sont ignorés après avoir quitté l'étape.
- Lorsque la connexion tierce est activée, le bouton d'autorisation et le formulaire de connexion sont chargés en parallèle. Le formulaire est utilisable dès qu'il est disponible, et le bouton d'autorisation peut être réessayé séparément en cas d'échec de chargement. Si la connexion tierce est la seule option disponible, c'est elle qui affiche l'indicateur de chargement.
- Le code de zone mobile, le code de vérification et le contenu de la convention sont chargés à la demande. Lors de changements répétés vers un mode de connexion déjà chargé, le cache est directement réutilisé.

## Utilisation de base

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Lorsqu'un seul mode de connexion est activé (par exemple, en enregistrant uniquement `AuthMail`), la barre de bascule `TabLine` n'est pas affichée en haut.
- Lorsqu'un seul canal est disponible pour l'inscription ou la réinitialisation du mot de passe, un clic y accède directement au formulaire correspondant en sautant la page de sélection du canal ; avec deux canaux ou plus, une page de sélection dynamique est affichée ; en l'absence de canaux disponibles, le point d'accès est masqué.
- Lorsque `AuthAccount` n'est pas enregistré, l'ouverture se fait directement sur le formulaire de connexion, sans afficher le bouton de retour à la liste des comptes.
- Les instances isolées indépendantes utilisent `authBind()`, qui renvoie `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Démonstration et commutateurs de fonctionnalités

La page de démonstration propose cinq commutateurs : « Gestion des comptes », « E-mail », « Mot de passe mobile », « SMS » et « Connexion tierce », permettant d'appeler en temps réel `use(...)` pour basculer entre les plugins enregistrés, afin de vérifier les modifications de la barre de navigation, de la page de sélection des canaux d'inscription/réinitialisation et de la liste des comptes.
