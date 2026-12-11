# @webc.site/compile

Bibliothèque d'outils de compilation front-end basée sur [oxc-parser](https://www.npmjs.com/package/oxc-parser) et [magic-string](https://www.npmjs.com/package/magic-string).

Accomplit trois tâches de compilation principales : réécriture des appels `$i18n` dans les composants, validation et packaging des entrées de traduction `.nt` en packs linguistiques compacts, et analyse des dépendances relatives et tierces dans le code source.

## Utilisation

Exemple tiré de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) :

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Convertit les fonctions de rappel `$i18n` en accès par index de tableau en mode production, et génère une source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrait les chemins de modules relatifs et les noms de paquets npm tiers du code source
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valider et construire le pack de langues Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Bonjour, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## API

### i18nTransform

Exportée par défaut depuis `@webc.site/compile`, avec la signature `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)` :

- Remplace les importations et appels `$i18n` provenant de `@webc.site/i18n` par `i18nReg` (mode production) ou `i18nDev` (mode développement)
- Valide que les fonctions de rappel sont obligatoirement des flèches et que leurs paramètres sont tous des identifiants purs, puis réécrit en toute sécurité les références de paramètres non masquées dans la chaîne de portée (prend en charge l'extension des propriétés d'objet abrégées comme `{ hello }` -> `{ hello: _l[0] }`)
- Retourne `{ code, map, changed }` ; si aucun `$i18n` n'est concerné, retourne `changed: false` tel quel

### Conversion et packaging de composants indépendants

Également exporté par défaut depuis `@webc.site/compile` :

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')` : réécrit `$i18n(...)` en un appel d'exécution ESM indépendant `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])` : réécrit les importations relatives `cssLoad` et `../` du produit de la première étape en une structure de répertoire racine de publication, injecte le CSS compressé et les références dédupliquées `./svg/<hash>.js`, et redirige `./i18n/<comp>/`

### Lecture des outils et des versions

Importés depuis `@webc.site/compile/fs.js` :

- `posNorm(path_str)` : convertit uniformément en chemins POSIX avec des slashs positifs
- `realDir(path_str)` : normalise et résout le chemin du répertoire réel après traitement des liens symboliques
- `isDir(path_str)` : vérifie si le chemin existe et est un répertoire
- `sha(input, len = 12, enc = 'base64url')` : calcule un résumé SHA-256 tronqué
- `csvSplit(li)` : divise une liste de paramètres séparés par des virgules, puis supprime les doublons et les valeurs vides
- `pkgVerRead(dir, fallback = '0.1.0')` : lit le numéro de version du fichier `package.json` dans le répertoire cible

### compileNt

Importés depuis `@webc.site/compile/nt.js`, analyse les entrées `i18n/<langue>/_.nt` dans le répertoire spécifié et les compile en packs linguistiques via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) et [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) :

- accepte la configuration `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- exporte par défaut un tableau ESM et un module de fonction fléchée ; intègre un échappement HTML minimal si nécessaire ; chaque entrée du `manifest` enregistre également `lang_li`
- en mode développement ou `demo_only`, génère des composants ou des packs de démonstration indépendants sous la forme `<comp_key>/<lang>.js` ; en mode production, regroupe les composants principaux par langue et utilise les 12 premiers caractères du SHA-256 encodés en base64url comme nom de fichier ; les entrées manquantes sont automatiquement comblées par la langue source et enregistrées dans `diag_li`
- Retourne `{ manifest, asset_li, diag_li }`

### checkNt

Importés depuis `@webc.site/compile/nt.js`, effectuent une pré-vérification statique de la structure et de la syntaxe :

- Acceptent la configuration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Imposent qu'un seul fichier `_.nt` existe par répertoire de langue, que les noms de clés respectent les conventions des identifiants et que les valeurs soient uniquement des chaînes de caractères ou des tableaux de chaînes, et valident la légitimité des emplacements de variables [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Analyse et vérification des dépendances

importe depuis `@webc.site/compile/deps.js` :

- `importScan(code, file_path = 'input.js')` : analyse les `import` statiques et les `import()` dynamiques littéraux, et renvoie `{ rel_li, pkg_li }` ; supprime automatiquement les doublons et filtre les protocoles intégrés `node:` et `bun:`
- `bareImportFind(out_dir, skip_name = '')` : parcourt récursivement les fichiers `.js` du produit de construction et renvoie le premier `[rel, pkg_li]` contenant encore des importations de paquets npm non qualifiés (renvoie `null` si toutes sont éliminées)

### Codes d'erreur et constantes

Importés depuis `@webc.site/compile/const.js` :

- Codes d'erreur numériques : `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de mode : `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
