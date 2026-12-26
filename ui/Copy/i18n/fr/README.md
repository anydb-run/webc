# Composant de bouton de copie d'icône en un clic (avec infobulle et réinitialisation automatique)

Affiche « Copier » au survol. Affiche « Copié » après écriture dans le presse-papiers, et « Échec de la copie » si le navigateur refuse l'écriture. L'indication se réinitialise automatiquement après deux secondes.

## Points clés d'intégration

Transmettez la fonction permettant d'obtenir le texte à `Copy(dom, textGet)`. Par exemple, pour copier le contenu d'un champ de saisie, utilisez `Copy(dom, () => input.value)` afin de lire la valeur actuelle uniquement au moment du clic. Aucun remontage n'est nécessaire lorsque le texte change. Appelez la fonction de désinstallation retournée lors de la sortie de la page.

## Exemple d'utilisation

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Description des paramètres

- `dom` : nœud cible de montage
- `textGet()`：fonction qui lit le texte à copier à chaque clic et doit obligatoirement retourner une chaîne de caractères
- Valeur de retour : fonction de nettoyage `unmount()`, qui détruit les événements, le minuteur et l'abonnement à la langue
