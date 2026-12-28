# Saisie du code de vérification et compte à rebours pour renvoi

Exécutez `webc add InputCode`. Un composant monte deux champs de saisie — compte et code de vérification — et configure les deux lignes de texte en une seule opération.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Code de vérification', 'Veuillez saisir le code reçu par e-mail')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` utilise par défaut l'e-mail ; le compte est obligatoire. En cas de format invalide, un message s'affiche sous le champ du compte et l'envoi est interrompu. Pour un formulaire SMS, transmettez `'tel'`, puis appelez `init('Numéro de téléphone', 'Code de vérification', 'Veuillez saisir le code reçu par SMS')`.
- `init(account_label, code_label, hint?)` met à jour sur place les deux libellés ainsi que l'invite du code de vérification. Si l'invite est omise, l'ancienne invite est effacée. Le changement de langue préserve les valeurs saisies, le focus et le compte à rebours.
- `sendCode(account, signal)` reçoit une chaîne d'e-mail ou de numéro de téléphone débarrassée des espaces en début et en fin, ainsi qu'un `AbortSignal`. La fonction peut renvoyer directement le nombre de secondes d'attente ou un `Promise<number>`. La démo renvoie par défaut `60`, autorisant un renvoi après 60 secondes. En production, le délai se base sur la valeur renvoyée par le serveur.
- Seul un nombre positif déclenche le compte à rebours. La valeur `0` indique qu'aucun envoi n'a été effectué ; en cas d'erreur, le bouton invite à réessayer. Pendant l'envoi, le bouton affiche l'animation [Load](https://webc.site/zh/ui/Load) ; après succès, il affiche « Envoyé » et un [compte à rebours circulaire](https://webc.site/zh/ui/Countdown). Le message de renvoi est accessible au survol, au toucher ou par focus clavier. Aucun envoi supplémentaire n'est possible pendant l'envoi ou le compte à rebours. Le démontage du composant interrompt la requête d'envoi.
- Après un envoi réussi, le focus est placé sur le champ du code de vérification. `code.value` est une chaîne qui conserve les zéros initiaux. Lors du changement de compte ou après un envoi réussi, l'ancien code et son message d'erreur associé sont effacés. Au retour à l'ancien compte, le temps restant est restauré.
- `unmount()` démonte les deux lignes, annule la requête et nettoie le code de vérification, le minuteur et les écouteurs.

## Champ de compte déjà présent dans le formulaire

Dans cet exemple, `initSender` correspond à la fonction `init` exportée par ce composant.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Code de vérification', 'Veuillez saisir le code reçu par e-mail')
```

`account` est un champ de saisie natif déjà existant, géré par le formulaire. Réutiliser le même `mount` permet de conserver le compte à rebours entre différents formulaires. Créez des émetteurs distincts pour la connexion par SMS, l'inscription et la réinitialisation du mot de passe, chacun avec son propre décompte.

En combinant avec [InputPhone](https://webc.site/zh/ui/InputPhone), utilisez `mount(form, phone.input, phone.number)`. Le troisième paramètre optionnel est une fonction qui lit la chaîne du compte ; l'envoi, la détection du changement de compte et le compte à rebours utilisent tous le numéro complet qu'elle renvoie.
