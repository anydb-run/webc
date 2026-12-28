# Compte à rebours circulaire

L'arc noir se raccourcit au fil du temps, tandis que le nombre de secondes restantes s'affiche au centre. Il peut être placé à côté du texte d'un bouton ou utilisé de manière autonome.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` renvoie une fonction de démarrage et une fonction de désinstallation. Le rappel est appelé immédiatement au démarrage, puis mis à jour chaque seconde. À la fin, il rappelle `0` et masque le cercle.
- `init(seconds, end?)` prend en entrée le nombre total de secondes et un horodatage optionnel de fin (en millisecondes). Si l'horodatage de fin est omis, le compte à rebours démarre immédiatement. Pour reprendre un compte à rebours existant, transmettez le nombre total de secondes et l'horodatage de fin d'origine ; l'arc conserve sa progression actuelle.
- Un nouvel appel à `init` remplace le compte à rebours précédent. `init(0)` le termine immédiatement, tandis que `unmount()` supprime le minuteur et retire le cercle.
