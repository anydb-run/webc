# Composant de bouton de copie d'icône en un clic (avec infobulle et réinitialisation automatique)

Contrôle compact de copie d'icône qui affiche une infobulle flottante après survol ou clic, puis se réinitialise automatiquement après deux secondes.

## Exemple d'utilisation

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Description des paramètres

- `dom` : nœud cible de montage
- `textGet()`：fonction qui lit le texte à copier à chaque clic et doit obligatoirement retourner une chaîne de caractères
- Valeur de retour : fonction de nettoyage `unmount()`, qui détruit les événements, le minuteur et l'abonnement à la langue
