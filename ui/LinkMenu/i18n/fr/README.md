# Menu de liens externes de la barre supérieure

Regroupez les plateformes d'hébergement de code, les comptes sociaux ou d'autres liens externes dans un seul bouton. Chaque lien s'ouvre dans un nouvel onglet, et vous pouvez aussi copier l'adresse via le menu contextuel du navigateur.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` affiche les liens dans l'ordre transmis. Chaque élément est de la forme `[clé, adresse]` ; veuillez fournir des adresses HTTP ou HTTPS fiables.
- Une liste vide n'affiche pas le bouton. S'il n'y a qu'un seul élément, un clic sur l'icône ouvre directement le lien. S'il y en a plusieurs, cliquez sur le bouton ou appuyez sur les flèches haut/bas pour déployer le menu, puis sélectionnez avec les flèches et appuyez sur Entrée pour ouvrir. Appuyez sur Échap pour replier le menu et ramener le focus sur le bouton.
- `github` et `atomgit` disposent de leurs propres icônes et noms de plateforme. Pour les autres clés, une icône de lien et le nom de la clé sont affichés par défaut. Le nom de la clé sert aussi de nom de classe CSS du lien ; vous pouvez définir `--link-icon: url('./svg/bsky.svg')` avec `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Vous pouvez appeler `init(nom du menu, liste des noms de liens)` dans le rappel `$i18n` pour mettre à jour les noms dans l'ordre d'origine tout en conservant le focus. Si la liste des noms est omise, les noms par défaut sont utilisés. Pour un lien unique, le premier élément de la liste sert de nom au bouton.
- `unmount()` replie le menu, supprime les nœuds et les écouteurs, et peut être appelé plusieurs fois.
