# Chargement asynchrone de modules et chargeur de réessai

Outil d'assemblage sandbox asynchrone en JS pur, qui affiche automatiquement l'animation de chargement [Load](../Load/) en CSS pur pendant le montage, gère l'annulation des conflits liés aux `import()` dynamiques, la capture d'erreurs et le rendu du bouton de réessai, et nettoie automatiquement le cycle de vie des sous-modules lors de la désinstallation.

## Exemple d'utilisation

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Échec du chargement, cliquez pour réessayer'
)
```

## Paramètres et valeurs de retour

- `host` : nœud du conteneur de montage
- `loader` : fonction de chargement de module retournant une Promise `() => import(...)`, devant exporter par défaut `(dom) => unmount`
- `onReady` : rappel optionnel de fin (déclenché après un montage réussi ou le rendu du bouton de réessai)
- `errTextGet` : fonction optionnelle de lecture du texte d'erreur `() => string`
- Renvoie la fonction de nettoyage `unmount()`, annulant les chargements en cours et désinstallant les sous-vues déjà montées
