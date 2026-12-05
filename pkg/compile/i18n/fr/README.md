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
  "import { $txt } from '@webc.site/web'\n" +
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

// Valide et construit séparément les packs linguistiques Web ESM et Lynx JSON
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
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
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

### Outils de gestion des chemins de fichiers

Importés depuis `@webc.site/compile/fs.js` :

- `posNorm(path_str)` : convertit uniformément en chemins POSIX avec des slashs positifs
- `realDir(path_str)` : normalise et résout le chemin du répertoire réel après traitement des liens symboliques
- `isDir(path_str)` : vérifie si le chemin existe et est un répertoire

### compileNt

Importés depuis `@webc.site/compile/nt.js`, analyse les entrées `i18n/<langue>/_.nt` dans le répertoire spécifié et les compile en packs linguistiques via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) et [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) :

- Accepte la configuration `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Prennent en charge `target: 'web'` (génère des tableaux ESM exportés par défaut et des modules de fonctions fléchées, avec échappement HTML minimal intégré si nécessaire) et `target: 'lynx'` (génère des tableaux de fragments JSON compacts)
- En mode développement, génère un pack par composant sous la forme `<comp_key>/<lang>.js` ; en mode production, regroupe tous les composants par langue et utilise les 12 premiers caractères SHA-256 encodés en base64url comme nom de fichier. Les entrées manquantes sont automatiquement comblées par la langue source et enregistrées dans `diag_li`
- Retourne `{ manifest, asset_li, diag_li }`

### checkNt

Importés depuis `@webc.site/compile/nt.js`, effectuent une pré-vérification statique de la structure et de la syntaxe :

- Acceptent la configuration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Imposent qu'un seul fichier `_.nt` existe par répertoire de langue, que les noms de clés respectent les conventions des identifiants et que les valeurs soient uniquement des chaînes de caractères ou des tableaux de chaînes, et valident la légitimité des emplacements de variables [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importés depuis `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` analyse les `import` statiques et les `import()` dynamiques littéraux :

- Retourne `{ rel_li, pkg_li }`, avec déduplication automatique et filtrage des protocoles intégrés `node:` et `bun:`, utilisé par `webc add` pour analyser récursivement les dépendances des composants et collecter les noms de paquets

### Codes d'erreur et constantes

Importés depuis `@webc.site/compile/const.js` :

- Codes d'erreur numériques : `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de mode et de cible : `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
