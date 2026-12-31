# Plugin de connexion via services tiers

Plugin autonome de connexion via comptes tiers pour [Auth](../Auth/), qui injecte les rappels d'autorisation et la liste des plateformes selon les besoins et charge dynamiquement [DropBar](../DropBar/) à l'ouverture du formulaire de connexion.

## Utilisation

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Les paramètres sont passés par position : `(authorize, provider_li)`.
- Chaque élément suit le format : `[Nom d'affichage, nom de classe CSS, ID numérique de la plateforme]` ; l'ID doit éviter les valeurs de `1` à `8`.
- `provider_li.js` intègre neuf plateformes courantes et leurs styles d'icônes associés ; ce fichier peut être omis lorsque des plateformes personnalisées sont utilisées.
