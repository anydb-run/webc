# Basculer un paramètre

Cliquez sur le texte ou l'interrupteur, ou mettez-le en focus puis appuyez sur la barre d'espace pour basculer. L'interrupteur utilise une case à cocher native et prend en charge la soumission du formulaire, la réinitialisation ainsi que les opérations au clavier.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar existant')
```

- La fonction `Switch(dom, checked, onChange)` est désactivée par défaut. Lorsque l'utilisateur la bascule, la fonction optionnelle `onChange(checked)` est appelée avec une valeur booléenne.
- `init(text)` définit l'étiquette affichée et le nom pour les lecteurs d'écran. Vous pouvez l'appeler à nouveau lors du changement de langue ; l'état de l'interrupteur reste inchangé.
- Lisez ou définissez l'état via `input.checked`. Une assignation effectuée dans le code ne déclenche pas le rappel. Définir `input.disabled = true` désactive temporairement l'interrupteur.
- Appelez `unmount()` pour supprimer le nœud et les écouteurs d'événements.
