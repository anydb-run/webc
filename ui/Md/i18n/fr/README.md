# Composant léger et sécurisé de rendu Markdown

Rend le texte Markdown en nœuds de mise en page intégrés à la toile, filtre les protocoles de lien dangereux et intègre des blocs de code `Code` ainsi que des boutons de copie.

## Points clés d'intégration

Transmettez simplement le conteneur et le texte Markdown pour afficher le corps du document ; les blocs de code et le bouton de copie sont montés par le composant. Si l'appelant a déjà généré un HTML statique, utilisez `mdHydrate(root)` pour reprendre les blocs de code et éviter un rendu redondant du corps du document.

## Exemple d'utilisation

```js
const [setMd, unmount] = Md(host, '# Titre\n\nContenu principal')
```

Le texte du code s'affiche immédiatement. Lorsqu'un bloc de code est rencontré, `Code` et `Copy` sont chargés ; pendant l'attente, un petit `Load` s'affiche en haut à droite. En cas d'échec du chargement, le texte peut toujours être sélectionné manuellement. Créez des options de rendu via `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) et transmettez-les en quatrième paramètre. Appelez `setMd(next_md, next_opt)` pour mettre à jour le contenu, et `unmount()` lors de la désinstallation.

## Paramètres et exports

- L'export par défaut `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monte le conteneur du document et renvoie `[setMd, unmount]`. `setMd(next_md, next_opt)` remplace le corps du document et les options.
- `codeMount(host, code, lang)` permet de personnaliser les blocs de code. `host` est le nœud d'espace réservé du bloc, `code` est le texte du code et `lang` est l'identifiant de langage du fence. Le deuxième élément de la valeur renvoyée sert de fonction de désinstallation. S'il est omis, le composant utilise `Code` et le bouton de copie intégrés.
- `opt` accepte les options de rendu de [markdown](https://webc.site/zh/ui/markdown), notamment `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` et `font_url`.
- Le rappel optionnel `onTitle(title)` reçoit de manière synchrone le titre de premier niveau de la première ligne lors du premier rendu et à chaque remplacement du corps du document. En l'absence de titre, une chaîne vide est transmise. Il peut servir directement à mettre à jour le titre d'une fenêtre contextuelle.
- Si vous avez seulement besoin de lire le titre et les métadonnées, importez `mdBrief` depuis `@webc.site/ui/markdown.js` afin d'éviter le chargement des styles du composant.
- Export nommé `mdSplit(md_text = '')` : extrait le premier titre commençant par `# ` comme résumé et renvoie `[brief, body, meta]`.
- Export nommé `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` : rend directement le contenu dans le nœud spécifié et renvoie la fonction de nettoyage.
- Nommer et exporter `mdHydrate(root)` : envelopper automatiquement les blocs de code `pre.MdCode` destinés au rendu statique dans un conteneur et y attacher un bouton de copie « Copy », puis renvoyer la fonction de désinstallation.
