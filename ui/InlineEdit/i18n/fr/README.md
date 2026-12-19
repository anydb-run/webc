# Modifier une seule ligne de texte en place

Adapté aux textes courts tels que noms d'utilisateur ou pseudonymes. Cliquez sur le crayon ou double-cliquez sur la valeur actuelle : la zone de saisie remplace la ligne affichée et sélectionne le texte d'origine. Appuyez sur Entrée ou cliquez sur la coche pour sauvegarder ; appuyez sur Échap ou cliquez sur la croix pour annuler. Le brouillon est conservé si vous quittez la zone de saisie.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Nom d\'utilisateur', 'Ce nom d\'utilisateur est déjà pris')
```

- `rename(value)` reçoit le texte après suppression des espaces en début et en fin. Un enregistrement réussi renvoie `1`, un refus renvoie `0`, et une erreur réseau déclenche une exception. Le retour asynchrone est pris en charge.
- Le contenu vide ne peut pas être soumis. Si le contenu n'a pas changé, la zone se replie automatiquement. En cas d'échec de la sauvegarde, la saisie est conservée ; vous pouvez réessayer après modification. La fonction optionnelle `onSaved(value)` n'est appelée que si la modification est réellement validée.
- Le dernier paramètre correspond à l'attribut `autocomplete` de la zone de saisie native, avec `off` comme valeur par défaut.
- `init(title, invalid?)` met à jour l'étiquette et le message de refus. Vous pouvez l'appeler à nouveau lors d'un changement de langue ; la saisie en cours est conservée.
- Un bouton externe peut appeler `start()` pour lancer l'édition. Appelez `unmount()` lorsque vous quittez la page.

Lors de la soumission simultanée de plusieurs zones de saisie, vous pouvez utiliser `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) pour monter le formulaire sur une page dédiée.
