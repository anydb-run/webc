# Composer les paramètres de compte selon les besoins

Utilisez `init(load)` pour créer la page de paramètres, puis `push` les champs dans l'ordre d'affichage. Chaque instance est configurée indépendamment ; les champs non ajoutés ne sont pas affichés. Une configuration minimale ne requiert qu'un seul champ.

```js
const settings = init(load).push(nameField(rename))
```

À l'ouverture de la page de paramètres, `Load` est d'abord affiché, puis le résumé apparaît une fois les données prêtes. Le menu et la boîte de confirmation de suppression ne sont chargés qu'à l'ouverture de la liste des contacts ; `Load` est affiché pendant le chargement. Les composants de saisie du numéro de téléphone, de code de vérification, de mot de passe ou de recadrage d'image ne sont chargés qu'à l'entrée dans la page d'édition. Il est possible de revenir en arrière pendant l'attente ; les résultats tardifs ne remplacent pas la page actuelle.

Dans la démonstration, l'interrupteur « Avatar existant » sert à comparer les deux options : téléversement et recadrage. Le désactiver puis le réactiver restaure l'avatar enregistré précédemment. Cet interrupteur n'affecte que la démonstration ; lors de l'intégration, l'état d'affichage est déterminé par l'adresse de l'avatar fournie dans les données.

## Champs combinés

`push(...field_li)` renvoie la même fonction de montage et prend en charge les appels en chaîne. Les champs ajoutés pendant que la page est ouverte conservent les saisies existantes et le compte à rebours des codes de vérification.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` est la fonction `init` de [Auth](https://webc.site/zh/ui/Auth). Vous pouvez également appeler directement `const unmount = settings(dom, uid, onSaved, onBack)`. Si `onBack` est fourni, un bouton Retour s'affiche sur la page d'accueil. Après un enregistrement réussi, la fonction optionnelle `onSaved` est appelée pour notifier le rafraîchissement de la liste des comptes depuis l'extérieur. En quittant la page, appelez `unmount()`.

## Modes d'édition

- S'il n'y a pas d'avatar, le texte « Avatar » est affiché ; cliquer sur le texte ou sur le crayon permet de sélectionner directement une image. S'il existe déjà un avatar, cliquer sur l'image ou sur le crayon ouvre [ImgCrop](https://webc.site/zh/ui/ImgCrop), où l'on peut recadrer à nouveau ou changer d'image. L'avatar n'est mis à jour qu'après enregistrement.
- Le nom d'utilisateur est édité en ligne à l'aide de [InlineEdit](https://webc.site/zh/ui/InlineEdit). Appuyez sur Entrée pour enregistrer et sur Échap pour annuler.
- Le mot de passe et les coordonnées sont édités sur des pages distinctes. En revenant en arrière, les contenus non soumis sont abandonnés. La page d'accueil des paramètres n'affiche que l'adresse e-mail principale et le numéro de téléphone principal.

## Chargement des données

`load(uid, signal)` renvoie `[nom d'utilisateur, liste d'adresses e-mail, liste de numéros de téléphone, adresse de l'avatar, indication qu'un mot de passe a été défini]`. Chaque coordonnée est représentée par `[valeur, indication qu'il s'agit de l'élément principal]`. Chaque type de coordonnée peut avoir un seul élément principal ; une liste vide est représentée par `[]` et l'absence d'avatar par une chaîne vide. Ne renvoyez pas le mot de passe.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` correspond à l'ID de l'utilisateur de la ligne dont la page de paramètres a été ouverte ; il peut différer du compte actuel. Le serveur doit vérifier l'état de connexion et les autorisations d'opération en fonction de cet ID. En cas d'échec du chargement, une nouvelle tentative est possible ; en quittant la page de paramètres, le chargement est annulé et les résultats tardifs sont ignorés.

## Sauvegarde des données

La fonction de rappel peut renvoyer directement le résultat ou une Promise. Hormis le téléchargement et l'envoi du code de vérification, une sauvegarde réussie renvoie `1`, un refus renvoie `0`, et toute exception de requête est levée directement. En cas d'échec, les données saisies sont conservées. Les soumissions répétées sont interdites pendant la sauvegarde. Après le renvoi de la valeur ou la fermeture de la fenêtre modale, les opérations déjà soumises continuent de s'exécuter ; en cas de succès, un rafraîchissement externe est tout de même notifié.

- `rename(uid, name)` sauvegarde le nom d'utilisateur après suppression des espaces en début et fin de chaîne, correspondant au nom d'affichage dans la liste des comptes.
- `upload(uid, file)` reçoit un fichier PNG recadré de 512 × 512. En cas de succès, il renvoie l'adresse de l'avatar affichable ; en cas d'échec, une chaîne vide. L'affichage de l'avatar peut être personnalisé via `avatarField(upload, renderAvatar)`, où `renderAvatar(dom, url)` renvoie une fonction de désinstallation. L'adresse de l'avatar doit être lisible par le canevas. Si la valeur affichée est un identifiant de ressource, un troisième paramètre `source(value, container)` peut être fourni pour renvoyer une adresse d'image lisible.
- Le quatrième paramètre de `avatarField(upload, renderAvatar, source, min_size)` permet de spécifier la longueur minimale du bord de recadrage sur l'image originale. Par défaut, l'affichage est multiplié par 2 pour conserver 256 pixels. Lors de l'utilisation du rendu par défaut, on peut écrire `avatarField(upload, undefined, undefined, 320)`. La sauvegarde est impossible si le décodage de l'image échoue ou si ses dimensions sont insuffisantes.
- `changePassword(uid, current, next)` modifie le mot de passe. Lors de la première définition, `current` est une chaîne vide. L'interface exige deux saisies du nouveau mot de passe, et le serveur vérifie le mot de passe actuel ainsi que le nouveau.

## Plusieurs adresses e-mail et numéros de téléphone

Les deux types de coordonnées partagent le même ensemble d'opérations. Au premier clic sur le crayon, une entrée est ajoutée directement. Si des entrées existent déjà, le clic sur le crayon ouvre la liste de gestion ; le bouton + en bas permet d'ajouter d'autres entrées. Chaque entrée est éditable. Le menu d'une autre entrée permet de la définir comme principale ou de confirmer sa suppression. Pour supprimer l'entrée principale, définir d'abord l'autre comme principale.

- `send(uid, value, signal)` envoie un code de vérification à la nouvelle adresse e-mail ou au nouveau numéro de téléphone et retourne le délai en secondes avant renvoi. Une exception est levée en cas d'échec de l'envoi. L'annulation de l'édition interrompt l'envoi. Le numéro de téléphone inclut l'indicatif international, par exemple `+8613900000000`.
- `save(uid, previous, value, code)` valide puis ajoute ou remplace la coordonnée. Lors d'un ajout, `previous` est une chaîne vide ; la première entrée devient automatiquement l'entrée principale. Lors d'un remplacement, le statut principal initial est conservé.
- `primary(uid, value)` définit la valeur indiquée comme l'entrée principale unique de ce type. L'ancienne entrée principale est conservée en tant qu'entrée ordinaire.
- `remove(uid, value)` supprime une entrée non principale.

## Extensions

`settings.push(customField)` ajoute un composant personnalisé. `customField(dom, uid, profile, onSaved, open)` reçoit le nœud de montage, l'ID utilisateur, le profil actuel, le rappel de rafraîchissement et la fonction pour ouvrir une sous-page. Le composant peut composer [EditRow](https://webc.site/zh/ui/EditRow), appeler `onSaved?.()` après un enregistrement réussi, et retourner une fonction de démontage pour libérer ses propres écouteurs et ressources.

Appeler `open(view)` ouvre une sous-page. `view(body, setTitle, back)` monte le contenu dans `body`, appelle `setTitle(text)` pour mettre à jour le titre, et retourne une fonction de démontage. Appeler `back()` après un enregistrement réussi ou une annulation. Pour des pages multi-niveaux, `open(view, previous)` permet de spécifier comment reconstruire la page précédente ; si omis, retour à l'accueil des paramètres.
