# En-tête de titre dégradé en relief centré

Combinaison d'un grand titre et d'un sous-titre centrés en haut de la page, réalisant une texture de gravure nette grâce à `background-clip: text` et à une ombre interne Crisp.

## Exemple d'utilisation

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Bibliothèque de composants multiplateforme minimaliste')
```

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `title` : texte du titre principal
- `brief` : texte du sous-titre
- Retourne `[setTitle, setBrief, unmount]` : fonctions de mise à jour du titre, de mise à jour du sous-titre et de nettoyage lors du démontage
