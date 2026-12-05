# Composant de bouton de copie en un clic (avec indication d'état de succès et réinitialisation automatique)

Contrôles de copie multiplateforme, fonctionnant sous Web et Lynx via le même ensemble de primitives fonctionnelles.

## Exemple d'utilisation

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Description des paramètres

- `dom` : nœud cible de montage
- `textGet` : fonction `() => string` permettant de lire le texte à copier lors d'un clic
- Valeur de retour : fonction de nettoyage `unmount()`, qui supprime les événements et l'abonnement à la langue
