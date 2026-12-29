# Plugin de connexion par téléphone et SMS

Plugin indépendant pour le canal mobile destiné à [Auth](../Auth/), injectant à la demande la connexion par SMS, la connexion par mot de passe mobile, l'envoi de codes de vérification, la réinitialisation du mot de passe et les rappels d'inscription.

## Utilisation

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Les paramètres sont passés par position : `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Lorsque la connexion par mot de passe mobile et la connexion par SMS sont activées simultanément, les onglets supérieurs chargent dynamiquement [DropChoice](../DropChoice/) à la demande pour basculer entre les sous-méthodes.
- Si seule l'une des deux méthodes est activée, `DropChoice` n'est pas chargé.
- [InputPhone](../InputPhone/) n'est chargé à la demande via un `import` dynamique que lorsque le formulaire mobile est ouvert.
