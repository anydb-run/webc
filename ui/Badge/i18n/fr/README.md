# Styles des badges de comptage et des pastilles de statut

Badge en pilule miniature à effet verre translucide (`.Badge`), orienté style uniquement, associant fond pastel, liseré fin et micro-rehaut en partie supérieure ; par défaut, typographie en chiffres tabulaires de `11px` ; cinq variantes sémantiques intégrées : neutre, primaire, succès, avertissement et erreur.

## Points clés d'intégration

Après avoir importé les styles, il suffit d'ajouter `Badge` au nœud de comptage. Pour mettre à jour le nombre, modifiez directement le texte ; pour changer d'état, remplacez les classes comme `Ok` ou `Err`. Aucune initialisation ni abonnement n'est nécessaire. Lorsque vous utilisez des couleurs pour indiquer l'état, conservez également la description textuelle.

## Exemples d'utilisation

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Description des classes de style

- `.Badge` : pilule de comptage en verre translucide de base (hauteur `20px`, corps `11px`), chiffres tabulaires `tabular-nums` activés
- `.Badge.Main` : label à fond pastel et liseré en couleur primaire
- `.Badge.Ok` : label à fond pastel et liseré en vert
- `.Badge.Warn` : label à fond pastel et liseré en ambre
- `.Badge.Err` : label à fond pastel et liseré en rouge
