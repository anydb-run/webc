# Sous-titre de section avec anneau bleu

Titre de section léger avec un marqueur d'anneau creux bleu `#0071e3`, prenant en charge le montage d'un emplacement pour contrôles supplémentaires à droite.

## Exemple d'utilisation

```js
const [setTitle, unmount] = O(section_el, 'Documentation du composant')
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `title` : texte du titre
- `rightRender(extra)` : fonction de rendu optionnelle pour l'emplacement de droite, pouvant retourner une fonction de nettoyage
- Retourne `[setTitle, unmount]` : fonction de mise à jour du titre et fonction de nettoyage lors du démontage
