# @webc.site/compile

Utiliser OXC pour analyser le JS, eslint-scope pour identifier les liaisons d'importation, et MagicString pour modifier le code source et générer les sourcemap.

Accomplit trois tâches de compilation principales : réécriture des appels `$i18n` dans les composants, validation et packaging des entrées de traduction `.nt` en packs linguistiques compacts, et analyse des dépendances relatives et tierces dans le code source.

## Utilisation

Exemple tiré de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) :

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Bonjour,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## API

### i18nFile

Importer depuis `@webc.site/compile`. Le compilateur reconnaît `$i18n` importé relativement à `$i18n/_.js` et prend en charge les alias d'importation. Les paramètres ou variables locales portant le même nom dans les fonctions imbriquées restent inchangés. Les macros ne peuvent être appelées que directement et acceptent une fonction fléchée. L'affectation d'une macro à une autre variable, le passage de plusieurs arguments effectifs ou l'utilisation de paramètres déstructurés déclenchent `ERR_MACRO_ARG`. Les noms des paramètres doivent figurer dans le dictionnaire source.

- Pour `i18nFile(code, file_path, root, from_lang, options)`, `code` est le code source du module, `file_path` le chemin absolu du module, `root` le répertoire racine du composant et `from_lang` la langue source. `options` contient `mode`, `manifest` et `demo_manifest` ; `mode` peut valoir `dev`, `prod` ou `comp`, les deux derniers étant les manifestes générés par `compileNt`. En l'absence de macro importée, la fonction renvoie `undefined` et l'appelant conserve le texte original. Lorsqu'une macro est trouvée, elle renvoie `{ code, map }` ; en mode composant autonome `comp`, aucune sourcemap n'est générée et `map` vaut `null`.
- Le compilateur remonte à partir du module courant pour rechercher le dictionnaire source, jusqu'à `demo/` ou la racine du projet. Les modules d'entrée des composants et les modules auxiliaires dans les sous-répertoires suivent la même règle.
- En mode développement `dev`, les noms de clés sont directement validés avec le dictionnaire source, déstructurés selon ces clés, et `i18nDev` est automatiquement importé depuis `$i18n/dev.js`. La mise à jour à chaud peut modifier l'ordre des entrées. `devLangCode` ne compile que le composant et la langue demandés.
- En production, les rappels sont déstructurés selon les index numériques du dictionnaire source. Si `copy` a l'index 0 et `failed` l'index 2, le rappel `(failed, copy) => …` est compilé en `({2:failed,0:copy}) => …`.
- En mode production `prod`, `i18nReg` est généré à partir de `manifest` et `i18nDemo` à partir de `demo_manifest` pour les démos en ligne. Le mode composant autonome `comp` utilise `i18nComp(import.meta.url, …)` pour localiser le paquetage linguistique propre au composant.

Fonctions d'aide à la compilation de langues importées depuis `@webc.site/compile/intl/compile.js` :

- `devLangCode(comp_dir, from_lang, lang)` : lit le dictionnaire source du composant et les entrées de la langue spécifiée, puis renvoie le code du module de paquetage linguistique en mode développement. Si la langue cible est absente, la langue source est utilisée en repli.
- `compRead(dir, from_lang)` : lit toutes les langues du composant et renvoie `{ keys, lang_li, fb_li, lang_map }` ; en l'absence de dictionnaire source, renvoie `undefined`. `keys` est la correspondance entre les noms de clés et leurs index numériques, et `lang_map` celle entre chaque langue et son objet dictionnaire.

### Publication de composants autonomes

`webc dl` lit directement les dictionnaires propres à chaque composant et réutilise `compAssets` pour générer les paquetages linguistiques, évitant ainsi le balayage récursif et l'inclusion d'entrées des sous-répertoires.

Importer `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` depuis `@webc.site/compile/pub.js`. `code` est le code source du module à publier, `comp` le nom du composant (son omission entraîne un traitement en tant que bloc partagé), `min_css` le texte de styles intégré à l'appel `cssLoad`, et `svg_hash_li` la liste des hachages SVG partagés à importer en tête du module. La fonction renvoie la chaîne de code source modifiée : elle réécrit les chemins relatifs de la version téléchargeable en chemins CDN, injecte le CSS et les SVG partagés, et redirige l'appel `i18nComp` importé vers `./i18n/<comp>/`.

La configuration globale par défaut du composant se trouve dans `default.js` au même niveau. `webc dl` conserve le code source modifiable et collecte ses dépendances ; `webc pub` publie le point d'entrée sous `nom_du_composant.default.js` et réécrit en synchronisation les importations relatives vers `./_.js` et les autres composants.

### Outils de fichiers et de types

Importés depuis `@webc.site/compile/fs.js` :

- `posNorm(path_str)` : convertit uniformément le chemin en notation POSIX à barres obliques ; une chaîne vide renvoie `'.'`.
- `realDir(path_str)` : renvoie le chemin réel du répertoire après normalisation et résolution des liens symboliques ; si le chemin n'existe pas, renvoie le chemin absolu résolu.
- `isDir(path_str)` : indique si le chemin existe et correspond à un répertoire.
- `isPathIn(parent, child)` : indique si `child` se trouve dans `parent` ou est identique à `parent`.
- `dirClean(dir)` : supprime récursivement le répertoire, puis le recrée vide.
- `fileCopy(src, dst)` : crée le répertoire parent de la destination et copie le fichier.
- `sha(input, len = 12, enc = 'base64url')` : calcule un condensé SHA-256 tronqué.
- `csvSplit(li = [])` : divise une liste d'arguments séparée par des virgules, puis en élimine les doublons et les valeurs vides.
- `pkgVerRead(dir, fallback = '0.1.0')` : lit le numéro de version dans le `package.json` du répertoire cible.

Importer `attrEsc(val)`, `htmlEsc(val)` et `xmlEsc(val)` depuis `@webc.site/compile/escape.js`, pour l'échappement respectif des valeurs d'attributs, du texte HTML et du texte XML. Les trois fonctions échappent `&`, `<`, `>` et `"` ; les deux dernières échappent en outre l'apostrophe respective en `&#39;` et `&apos;`.

Importez depuis `@webc.site/compile/type.js` les fonctions de vérification de type `isStr(val)`, `isArr(val)`, `isBuf(val)` et `isObj(val)`. Elles déterminent les types de base par leur constructeur, sans utiliser `typeof` ni effectuer de vérifications inter-realm.

### Outils de balayage et d'AST

Importer depuis `@webc.site/compile/scan.js` :

- `dirSubList(dir)` : renvoie la liste des noms des sous-répertoires du répertoire, triés par nom et en ignorant les éléments commençant par un point.
- `walkFiles(dir, skip_name = '')` : renvoie récursivement tous les chemins de fichiers du répertoire, avec possibilité d'omettre l'élément de premier niveau portant le nom spécifié.
- `compScan(ui_root)` : Scanne les répertoires de composants contenant `_.js` ou `_.styl` et renvoie une liste d'objets `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)` : Fusionne les codes de langue des composants et des répertoires supplémentaires, puis renvoie une liste triée et sans doublons. `comp_li` peut recevoir les résultats existants de `compScan` pour réutilisation.

Importation depuis `@webc.site/compile/ast.js` :

- `jsParse(code, file_path = 'input.js', range = false)` : Analyse le code ESM à l'aide d'oxc et renvoie l'AST du programme. En cas d'erreur de syntaxe, lève `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)` : Parcourt l'AST à l'aide du `Visitor` d'oxc. `handlers` est indexé par type de nœud.

### compileNt

Importation de `compileNt` et `checkNt` depuis `@webc.site/compile/nt.js`. La liste des répertoires est passée en premier paramètre. Chaque appel lit la configuration indépendamment, ce qui permet une compilation concurrente.

`await compileNt(dir_li, options)` : Scanne les entrées `i18n/<langue>/_.nt` dans les répertoires spécifiés et les compile en packs de langue via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) et [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) :

- `options` peut être omis. `cwd` prend par défaut le répertoire de travail courant, `from_lang` par défaut `zh`, `mode` par défaut `prod`, `suffix` par défaut `.js`.
- `accept(dir)` décide s'il faut scanner avant d'entrer dans un répertoire. Passer `dict_map` permet de conserver les dictionnaires déjà analysés par répertoire afin de les réutiliser au cours de la même construction. Le site nomme les ressources selon leurs octets finaux ; définir `suffix: null` saute le calcul du hachage des noms de fichiers intermédiaires.
- Les démos sont ignorées par défaut. Utilisez `include_demo: true` pour les inclure, ou `demo_only: true` pour compiler uniquement les démos. En mode `demo_only`, l'absence de dictionnaire de démo est autorisée : une liste vide et un ensemble de ressources vides sont renvoyés. Dans les autres modes, l'absence de dictionnaire source provoque une erreur.
- Les modules ESM sont produits avec un échappement HTML intégré selon les besoins. Chaque entrée du `manifest` comprend l'identifiant du composant `id`, la correspondance des noms de clés vers les indices `keys` et la liste des langues `lang_li`. Le dictionnaire conserve toutes les clés de la langue source, classées dans l'ordre des fichiers sources.
- `dev` produit, par composant, un objet de noms de clés et prend en charge l'insertion et le réordonnancement des entrées lors des mises à jour à chaud. `comp` produit, pour les composants indépendants et les démos en ligne, des tableaux lus par index. Dans les deux cas, le chemin de fichier est `<comp_key>/<lang>.js`.
- `prod` regroupe les tableaux des composants principaux par langue et utilise les 12 premiers caractères base64url du SHA-256 comme nom de fichier ; les entrées manquantes sont automatiquement comblées par la langue source et consignées dans `diag_li`
- Retourne `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` : Vérifie les dictionnaires des composants et des démos. Si le répertoire de travail est omis, le répertoire courant est utilisé. Si la langue source est omise, toutes les langues sont vérifiées ; sinon, seule la langue spécifiée est contrôlée.

- Imposent qu'un seul fichier `_.nt` existe par répertoire de langue, que les noms de clés respectent les conventions des identifiants et que les valeurs soient uniquement des chaînes de caractères ou des tableaux de chaînes, et valident la légitimité des emplacements de variables [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Analyse et vérification des dépendances

Importer depuis `@webc.site/compile/dep_li.js` :

- `specScan(code, file_path)` renvoie le chemin relatif, le nom complet du module, la présence d'exportations et la présence d'une exportation par défaut ; il reconnaît les importations statiques, les réexportations ainsi que les importations dynamiques utilisant des chaînes de caractères ou des littéraux de modèle sans interpolation.
- `importScan(code, file_path = 'input.js')` : analyse les `import` statiques et les `import()` dynamiques littéraux, et renvoie `{ rel_li, pkg_li }` ; supprime automatiquement les doublons et filtre les protocoles intégrés `node:` et `bun:`

Importer `depGraph` et `depWalk` depuis `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` répertorie les répertoires racines des composants locaux et externes. `alias_root` est le répertoire pointé par `@webc.site/ui/`. Les liens symboliques conservent les chemins logiques au sein du projet.
- `scan(file)` n'analyse un même fichier qu'une seule fois par construction, conserve les informations de référence et d'exportation, puis libère l'arbre syntaxique. `expand(spec, follow)` peut compléter les fichiers correspondant aux modules virtuels et aux alias de framework.
- `dependencies(dir, demo = false, entry_li = [])` scanne le répertoire et les points d'entrée supplémentaires, et renvoie une correspondance entre les répertoires de composants et les chemins intermédiaires. Par défaut, le répertoire de démonstration est ignoré ; les fichiers de démonstration importés explicitement participent toutefois à la vérification.
- Chaque fois que `depWalk` atteint un nouveau répertoire, il appelle `check(dir, chain)`. Les résultats sont triés de manière à ce que les dépendances précèdent. Le balayage couvre les importations statiques, les réexportations, les importations dynamiques, les adresses de ressources, ainsi que les inclusions de styles et de modèles. Les importations dynamiques non littérales doivent être explicitement marquées comme chargées au moment de l'exécution.

### Outils pour les ressources SVG

- `@webc.site/compile/svgDataUrl.js` exporte par défaut `svgDataUrl(source)` : comprime les espaces blancs et les guillemets dans les SVG simples et renvoie une URL `data:image/svg+xml,` prête à être insérée dans du CSS. Si le SVG contient du texte, du CDATA ou des guillemets mixtes, la structure d'origine est conservée.
- `@webc.site/compile/svgShare.js` exporte par défaut `svgShare(css_map, share)` : `css_map` est une correspondance entre les clés de ressources et le texte CSS. `share(hash, definition, owner_set)` reçoit le hachage de la définition SVG partagée, la définition de la variable `--w_<hash>` et l'ensemble des clés de ressources concernées. Lorsqu'une ressource est utilisée à plusieurs reprises, sa définition reste dans sa propre feuille de style ; les définitions partagées entre plusieurs ressources sont gérées par le callback. La fonction modifie `css_map` in situ.

### Codes d'erreur et constantes

Importés depuis `@webc.site/compile/const.js` :

- Codes d'erreur numériques : `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de mode : `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
