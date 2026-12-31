# Champ de saisie permettant de visualiser le mot de passe

Exécutez `webc add InputPassword`. Le composant réutilise l'étiquette flottante et le champ de saisie natif de [Input](https://webc.site/zh/ui/Input). Cliquez sur l'icône de l'œil à droite pour basculer entre affichage et masquage, tout en conservant la valeur saisie et la position du curseur.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nouveau mot de passe', 'Veuillez saisir votre nouveau mot de passe')
```

- `InputPassword(dom, value?, cls?)` masque le mot de passe par défaut et utilise une valeur initiale vide. `cls` prend en charge des styles tels que `Sm` et `Err` (voir les [styles d'Input](https://webc.site/zh/ui/Input)).
- La connexion utilise par défaut `current-password`. Lors de l'inscription ou de la réinitialisation d'un mot de passe, définissez `input.autocomplete` sur `new-password`.
- `init(label, hint?)` met à jour l'étiquette et l'indication de focus en une seule fois ; si l'indication est omise, l'ancienne indication est effacée. Cette fonction peut être appelée dans un rappel `$i18n`. Le texte de lecture d'écran du bouton de visualisation est mis à jour automatiquement par le composant.
- Lorsque `input.disabled = true` est défini, le bouton de visualisation est masqué. L'appel à `unmount()` efface le mot de passe et supprime le nœud ainsi que les écouteurs d'événements.
