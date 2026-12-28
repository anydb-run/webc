# Compilation isomorphe Pug et mise à jour incrémentale du DOM

Compile les modèles Pug en fonctions de rendu HTML côté serveur et en modules de mise à jour fine du DOM côté navigateur. L'artefact navigateur ne contient pas de parseur Pug, il dépend uniquement d'un runtime léger.

## Utilisation

Exemple issu de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) :

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Le même modèle Pug génère à la fois le HTML côté serveur et le module de mise à jour incrémentale côté navigateur
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['composant', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## API

### ssrCompile

Importez `ssrCompile` et `ssrCompileFile` depuis `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compile le code source Pug et retourne une fonction de rendu `(...args) => html`. `filename` sert à résoudre les `include` relatifs, `basedir` est le répertoire de référence pour les chemins d'inclusion, et `param_li` spécifie les noms de paramètres de la fonction de rendu.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` lit et compile directement le fichier modèle. Si `basedir` est vide, le répertoire du modèle est utilisé.
- Les paramètres par défaut sont `['p', 's', 'c', 'h']` ; on peut extraire les données de
- Les fonctions générées ne dépendent que des fonctions utilitaires du temps d'exécution et ne chargent pas le module Pug. En cas d'échec de l'analyse du modèle, `ERR_PUGC_PARSE` est levée ; en cas de type de nœud non pris en charge, `ERR_PUGC_UNSUPPORTED` est levée.

### domCompile

Importer `domCompile` et `domCompileFile` depuis l'entrée par défaut `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compile en une chaîne de module ESM autonome. `filename` et `basedir` servent à résoudre les `include`, `rt_spec` précise le spécificateur de module du temps d'exécution, et `param_sig` définit la signature des paramètres de la fonction exportée par défaut du module.
- L'export par défaut du module est `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` est un fragment de document pouvant être inséré directement dans la page, `node_li` est la liste des nœuds de squelette statique, `patch(...args)` met à jour sur place le texte, les attributs, les conditions et les listes, et `unmount()` nettoie les nœuds enfants.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` lit et compile un fichier modèle ; lorsque `basedir` est vide, le répertoire contenant le modèle est utilisé.
- Les listes réutilisent les nœuds par clé après compilation ; il n'y a pas de DOM virtuel, et au temps d'exécution seules les fonctions utilitaires sont importées.

### pugAstParse et pugFileParse

Importer `pugAstParse` et `pugFileParse` depuis `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analyse la chaîne source et développe les `include` via `pug-load`, renvoyant l'AST Pug aplati ; en cas d'échec de l'analyse, `[ERR_PUGC_PARSE, filename, message]` est levé.
- `pugFileParse(file_path, basedir = '')` lit et analyse un fichier modèle ; lorsque `basedir` est vide, `pug-load` utilise le répertoire du modèle.

### Attributs et conditions

Importer depuis `@webc.site/pugc/attr.js` :

- `htmlEsc(val)` : échappement du texte HTML et des valeurs d'attributs.
- `attrHtml(name, val)` : génère un fragment d'attribut HTML unique. `null`, `undefined` et `false` renvoient une chaîne vide, `true` ne renvoie que le nom de l'attribut, les autres valeurs sont échappées puis insérées entre guillemets doubles.
- `attrParts(attr_li = [], strip_key = false)` : décompose la liste d'attributs `{ name, val }` en fragments statiques et expressions dynamiques, renvoie `[parts, dynamic_class_li]` en préservant l'ordre des attributs. `strip_key` ignore l'attribut `key`.

Importer `condChain(node)` depuis `@webc.site/pugc/analyze.js` : dépliage des nœuds conditionnels Pug imbriqués en `[[test, block], ...]`, la branche `else` finale utilisant une chaîne vide comme expression de test.

### Temps d'exécution et constantes

- `@webc.site/pugc/rt.js` fournit les fonctions `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` et `$rmBlock` utilisées par le code compilé.
- `$tpl(html)` renvoie une fonction de duplication de fragment ; une fois appelée, elle retourne `[frag, node_li]`. `$f(node)` et `$n(node)` lisent respectivement le premier nœud enfant et le frère suivant. `$t(node, val)` met à jour le texte, `$a(el, key, val)` met à jour un attribut, `$cls(...parts)` fusionne les noms de classes, `$c(el, val)` définit `className`, et `$h(el, html)` insère du HTML de confiance.
- `$if(anchor, branch_li)` renvoie `[update, unmount]`, `update(index, arg_li)` bascule et réutilise les branches conditionnelles sur place, chaque élément de `branch_li` étant une fonction retournant une instance de rendu. `$each(anchor, itemMake, keyFn)` renvoie `[update, unmount]`, `update(list, outer_li)` réutilise les éléments de liste par clé, `keyFn(item, index)` utilise l'indice lorsqu'il est omis. `$rmBlock(node_li, un_li)` exécute séquentiellement les fonctions de nettoyage et supprime la liste de nœuds.
- `@webc.site/pugc/const.js` exporte `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` et `VOID_TAG_SET`.
- Les codes d'instruction de compilation `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) et `OP_EACH` (6) servent à transmettre la représentation intermédiaire entre `analyze.js` et `dom.js`.
