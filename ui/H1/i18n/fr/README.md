# En-tête métallique centré avec dégradé

Combinaison de titre principal et de sous-titre centrés, destinée à l'en-tête d'une page, avec un subtil dégradé métallique et une mise en page épurée.

## Exemple d'utilisation

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Bibliothèque de composants multiplateforme minimaliste')
```

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `title` : texte du titre principal
- `brief` : texte du sous-titre
- Retourne `[setTitle, setBrief, unmount]` : fonctions de mise à jour du titre, de mise à jour du sous-titre et de nettoyage lors du démontage
