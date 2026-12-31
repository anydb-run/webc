# Composant léger et sécurisé de rendu Markdown

Rend le texte Markdown en nœuds de mise en page intégrés à la toile, filtre les protocoles de lien dangereux et intègre des blocs de code `Code` ainsi que des boutons de copie.

## Points clés d'intégration

Transmettez simplement le conteneur et le texte Markdown pour afficher le corps du document ; les blocs de code et le bouton de copie sont montés par le composant. Si l'appelant a déjà généré un HTML statique, utilisez `mdHydrate(root)` pour reprendre les blocs de code et éviter un rendu redondant du corps du document.

## Exemple d'utilisation

```js
const [setMd, unmount] = Md(host, '# Titre\n\nContenu principal')
```

Le texte du code s'affiche immédiatement. Lorsqu'un bloc de code est rencontré, `Code` et `Copy` sont chargés ; pendant l'attente, un petit `Load` s'affiche en haut à droite. En cas d'échec du chargement, le texte peut toujours être sélectionné manuellement. Créez des options de rendu via `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) et transmettez-les en quatrième paramètre. Appelez `setMd(next_md, next_opt)` pour mettre à jour le contenu, et `unmount()` lors de la désinstallation.

## Plusieurs diagrammes de flux dans un même document

Chaque diagramme est écrit séparément dans un bloc de code `mermaid`. Le premier diagramme déclenche le téléchargement du moteur de rendu, les autres partagent ce même chargement. Pendant l'attente, l'emplacement de chaque diagramme affiche [Load](../Load/). Les articles sans diagramme de flux ne téléchargent pas le moteur de rendu.

Par exemple, les deux diagrammes ci-dessous peuvent utiliser les mêmes numéros de nœuds sans se perturber mutuellement.

```mermaid
flowchart LR
  A[Modifier l'article] ==>|Sauvegarder| B[Générer la page]
```

```mermaid
graph LR
  A[Ouvrir la page] ==>|Chargement à la demande| B[Afficher le diagramme de flux]
```

En cas d'échec du chargement du module, de type de diagramme non pris en charge ou d'absence de nœuds dans le diagramme, le code source correspondant est conservé. Après mise à jour du contenu ou désinstallation du composant, les anciennes tâches de chargement ne modifient pas le nouveau contenu.

## Paramètres et exports

- L'export par défaut `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monte le conteneur du document et renvoie `[setMd, unmount]`. `setMd(next_md, next_opt)` remplace le corps du document et les options.
- `codeMount(host, code, lang)` permet de personnaliser les blocs de code. `host` est le nœud d'espace réservé du bloc de code, `code` est le texte du code et `lang` l'identifiant de langage de la grille (fence). La deuxième valeur retournée sert de fonction de désinstallation. Le passage de ce rappel prend en charge tous les blocs de code, y compris les diagrammes de flux.
- `opt` accepte les options de rendu de [markdown](https://webc.site/zh/ui/markdown), notamment `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` et `font_url`.
- Le rappel optionnel `onTitle(title)` reçoit de manière synchrone le titre de premier niveau de la première ligne lors du premier rendu et à chaque remplacement du corps du document. En l'absence de titre, une chaîne vide est transmise. Il peut servir directement à mettre à jour le titre d'une fenêtre contextuelle.
- Si vous avez seulement besoin de lire le titre et les métadonnées, importez `mdBrief` depuis `@webc.site/ui/markdown.js` afin d'éviter le chargement des styles du composant.
- Export nommé `mdSplit(md_text = '')` : extrait le premier titre commençant par `# ` comme résumé et renvoie `[brief, body, meta]`.
- Export nommé `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` : rend directement le contenu dans le nœud spécifié et renvoie la fonction de nettoyage.
- Export nommé `mdHydrate(root)` : charge respectivement le moteur de rendu et le bouton de copie pour les diagrammes de flux et les blocs de code ordinaires dans les pages statiques. La fonction de désinstallation retournée restaure les nœuds d'origine.
