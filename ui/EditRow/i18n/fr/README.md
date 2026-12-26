# Éditer sur la ligne existante et enregistrer

Le champ et sa valeur actuelle sont affichés à gauche ; pour une valeur vide, seul le nom du champ est affiché. Cliquez sur le crayon pour déplier le formulaire, appuyez sur Entrée pour enregistrer ou sur Échap pour annuler. La validation des champs est gérée par [Input](https://webc.site/zh/ui/Input). En cas de rejet de la soumission ou d'exception lors de la requête, un message s'affiche au-dessus des boutons d'action, et le brouillon est conservé pour permettre une nouvelle tentative.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Ville')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Ville actuelle', 'Veuillez saisir le nom de la ville')
```

- `EditRow(dom, value, editor, onSaved?, render?)` reçoit la chaîne actuelle et l'éditeur. Par défaut, le contenu est affiché sous forme de texte ; vous pouvez également utiliser `render(dom, value)` pour afficher un avatar ou d'autres éléments, et renvoyer éventuellement une fonction de nettoyage.
- `editor(form, value)` renvoie `[premier champ de saisie, submit, unmount]`. Lors de la soumission, appelez `submit()` : en cas de succès, une nouvelle chaîne d'affichage est renvoyée ; en cas de rejet, `null` est renvoyé ; en cas d'exception, celle-ci est directement levée. La soumission asynchrone est prise en charge ; en cas d'échec, les données saisies sont conservées.
- `init(title, invalid?, action?)` met à jour le nom du champ, le message de rejet et l'indicateur d'icône, tout en conservant le contenu en cours d'édition. Un bouton externe peut également appeler `start(button)` pour lancer l'édition.
- En cas de succès, `onSaved(value)` est appelé. Appelez `unmount()` pour nettoyer le formulaire et le contenu affiché ; les enregistrements déjà soumis continuent d'être notifiés à l'appelant.

## Utiliser séparément la ligne d'affichage et le formulaire

- `editLine(dom, onEdit, pos?)` renvoie la ligne d'affichage. Appelez `init(title, value, action)` pour mettre à jour les libellés. Le `leading` à gauche permet de monter un avatar, tandis que `current` affiche la valeur actuelle. Le crayon utilise [Pop](https://webc.site/zh/ui/Pop) pour afficher les indications d'action, positionnées par défaut à gauche. Un clic sur le crayon déclenche `onEdit` ; en quittant la page, `unmount()` est appelé.
- `editForm(dom, editor, value, onSaved, onCancel)` monte le formulaire dans le conteneur spécifié et renvoie `[init, unmount]`. Appelez `init(invalid)` pour définir le message de rejet. L'éditeur peut recevoir un troisième paramètre correspondant au bouton d'enregistrement ; définissez `disabled` tant que le contenu n'est pas prêt.
- Lorsque seule une courte ligne de texte est à modifier, utilisez directement [InlineEdit](https://webc.site/zh/ui/InlineEdit).
