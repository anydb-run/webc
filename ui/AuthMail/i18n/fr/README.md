# Plugin de connexion et d'inscription par e-mail

Plugin de canal e-mail indépendant destiné à [Auth](../Auth/), injectant à la demande la connexion par mot de passe, l'envoi de codes de vérification, la réinitialisation du mot de passe et les rappels d'inscription.

## Utilisation

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Les paramètres sont passés par position : `(login, send?, reset?, signup?)`.
- Lorsque `send` ou `signup` est omis, le lien d'inscription est masqué ; lorsque `login`, `send` ou `reset` est omis, le lien de réinitialisation du mot de passe est masqué.
- Le composant de champ de saisie e-mail [Input](../Input/) n'est chargé à la demande par un `import` dynamique que lorsque le formulaire e-mail est ouvert.
- Appeler `off()` permet de désactiver ce plugin à tout moment ; l'interface Auth met alors à jour en temps réel la barre de navigation ainsi que les liens d'inscription et de réinitialisation.
