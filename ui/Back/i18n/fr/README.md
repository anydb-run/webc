# Bouton de retour circulaire en verre dépoli

Bouton de retour circulaire en verre dépoli conforme aux spécifications des boutons d'outils globaux, prenant en charge les redirections de lien et les rappels de clic personnalisés.

## Exemple d'utilisation

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `href` : adresse du lien de redirection, par défaut `'/'` ; si une chaîne vide est passée, le bouton est rendu cliquable
- `onTap(e)` : rappel de clic optionnel
- Valeur de retour : fonction `unmount()` de nettoyage, qui supprime le nœud et libère les événements ainsi que les abonnements linguistiques
