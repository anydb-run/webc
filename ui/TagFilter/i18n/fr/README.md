# Sélecteur déroulant pour filtrer les cartes par tag

Hydrater le menu déroulant `.TagFilter` généré côté serveur (structure DOM de `ui/Select`) en un composant `Select` interactif. Après sélection d'un tag, masquer les `.TlCard` non correspondantes dans le scope ainsi que les `.TlYear` sans carte visible.

## Points clés d'intégration

Transmettez à `tagFilter(scope)` le nœud racine contenant à la fois la barre de filtrage et les cartes de chronologie. Le filtrage n'affecte que ce conteneur. Liez la barre principale et le tiroir une fois chacun, et appelez respectivement leurs fonctions de nettoyage lors de la destruction. Un second paramètre facultatif peut spécifier la valeur d'étiquette sélectionnée initialement ; s'il est omis, toutes les étiquettes sont sélectionnées.

## Exemple d'utilisation

```js
// Le scope, généré directement par la page ou obtenu par clonage, contient .TagFilter et .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convention

- Nœuds d'option `.Opt[data-val]` ; un `data-val` vide signifie « tous » ; `.OptTxt` correspond au nom du tag ; `.OptMeta` (facultatif) indique le nombre d'articles
- Les cartes `.TlCard[data-tag]` contiennent des slugs de tags séparés par des espaces
- Retourne une fonction de désinstallation ; sur le contenu cloné du tiroir, elle peut être rappelée, chaque instance effectuant un filtrage indépendant
