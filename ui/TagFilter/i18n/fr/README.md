# Sélecteur déroulant pour filtrer les cartes par tag

Hydrater le menu déroulant `.TagFilter` généré côté serveur (structure DOM de `ui/Select`) en un composant `Select` interactif. Après sélection d'un tag, masquer les `.TlCard` non correspondantes dans le scope ainsi que les `.TlYear` sans carte visible.

## Exemple d'utilisation

```js
// Le scope, généré directement par la page ou obtenu par clonage, contient .TagFilter et .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convention

- Nœuds d'option `.Opt[data-val]` ; un `data-val` vide signifie « tous » ; `.OptTxt` correspond au nom du tag ; `.OptMeta` (facultatif) indique le nombre d'articles
- Les cartes `.TlCard[data-tag]` contiennent des slugs de tags séparés par des espaces
- Retourne une fonction de désinstallation ; sur le contenu cloné du tiroir, elle peut être rappelée, chaque instance effectuant un filtrage indépendant
