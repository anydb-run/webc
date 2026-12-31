# Sous-titre de section avec anneau bleu

Titre de section léger avec un marqueur d'anneau creux bleu `#0071e3`, prenant en charge le montage d'un emplacement pour contrôles supplémentaires à droite.

## Points clés d'intégration

Passer uniquement `O(dom, title)` suffit à générer un titre de section. Pour afficher des boutons d'action à droite, fournissez `rightRender(extra)` et renvoyez la fonction de désabonnement des événements afin que le composant de titre puisse effectuer le nettoyage. `setTitle(text)` conserve le contenu de droite lors de la mise à jour du titre.

## Exemple d'utilisation

```js
const [setTitle, unmount] = O(section_el, 'Documentation du composant')
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `title` : texte du titre
- `rightRender(extra)` : fonction de rendu optionnelle pour l'emplacement de droite, pouvant retourner une fonction de nettoyage
- Retourne `[setTitle, unmount]` : fonction de mise à jour du titre et fonction de nettoyage lors du démontage
