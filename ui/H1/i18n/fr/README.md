# En-tête de titre dégradé en relief centré

Combinaison d'un grand titre et d'un sous-titre centrés en haut de la page, réalisant une texture de gravure nette grâce à `background-clip: text` et à une ombre interne Crisp.

## Points clés d'intégration

Après le montage, appelez `init(title, brief?)` pour définir synchroniquement le titre et le sous-titre. Si le second paramètre est omis, le sous-titre est effacé. Lors du changement de langue, le nœud d'origine est conservé ; lors de la destruction de la page, appelez `unmount()`.

## Exemple d'utilisation

```js
const [init, unmount] = H1(host)
init('WebC', 'Bibliothèque de composants multiplateforme minimaliste')
```

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `title` : texte du titre principal
- `brief` : texte du sous-titre
- Retourne `[init, unmount]`, utilisé pour mettre à jour le contenu et désinstaller le composant
