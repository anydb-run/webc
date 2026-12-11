# @webc.site/compile

A frontend build-time tooling library based on [oxc-parser](https://www.npmjs.com/package/oxc-parser) and [magic-string](https://www.npmjs.com/package/magic-string).

Performs three core compilation tasks: rewriting `$i18n` calls within components, validating and bundling `.nt` translation entries into compact language packs, and scanning relative and third-party package dependencies in the source code.

## Usage

The demo is from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Converts $i18n callback functions to production-mode array-index access and generates a source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extracts relative module paths and third-party npm package names from the source code
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validate and build Web ESM language packs
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hello, $[name]\n'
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

Exported from the default entry point of `@webc.site/compile`, with the signature `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Replaces `$i18n` imports and calls from `@webc.site/i18n` with `i18nReg` (production mode) or `i18nDev` (development mode)
- Validates that callbacks must be arrow functions and that all parameters are plain identifiers. Safely rewrites unshadowed parameter references within the scope chain (supports shorthand object property expansion, e.g. `{ hello }` -> `{ hello: _l[0] }`)
- Returns `{ code, map, changed }`. When no `$i18n` is involved, returns `changed: false` unchanged

### Standalone Component Packaging and Transformation

Also exported from the default entry point of `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Rewrites `$i18n(...)` into standalone ESM runtime calls to `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Rewrites `cssLoad` and `../` relative imports in the first-step output into a release-root directory structure. Injects compressed CSS and deduplicated `./svg/<hash>.js` references, and redirects `./i18n/<comp>/`

### Tools and Version Reading

Imported from `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Uniformly converts to POSIX forward-slash paths
- `realDir(path_str)`: Resolves and normalizes the actual directory path after following symbolic links
- `isDir(path_str)`: Determines whether a path exists and is a directory
- `sha(input, len = 12, enc = 'base64url')`: Computes a truncated SHA-256 digest
- `csvSplit(li)`: Splits a comma-separated list and removes duplicates and empty entries
- `pkgVerRead(dir, fallback = '0.1.0')`: Reads the version number from `package.json` in the target directory

### compileNt

Imported from `@webc.site/compile/nt.js`. Scans `i18n/<language>/_.nt` entries in the specified directory and compiles them into language packs via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) and [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Accepts configuration `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Outputs a default-exported ESM array and arrow-function modules, with minimal built-in HTML escaping as needed; each `manifest` entry also records `lang_li`
- In dev mode or when `demo_only` is set, outputs standalone component/demo packages as `<comp_key>/<lang>.js`; in production mode, aggregates main components by language and uses the first 12 characters of the SHA-256 hash in base64url encoding as filenames. Missing entries are automatically filled via source-language fallback and recorded in `diag_li`
- Returns `{ manifest, asset_li, diag_li }`

### checkNt

Imported from `@webc.site/compile/nt.js`. Performs static structure and syntax prechecks:

- Accepts the configuration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Enforces that each language directory contains at most one `_.nt` file, that key names conform to identifier syntax, and that values are limited to strings or arrays of strings. Also validates the legitimacy of [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variable slots

### Dependency Scanning and Checking

Imported from `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Parses static `import` statements and literal dynamic `import()` calls, returning `{ rel_li, pkg_li }`. Automatically deduplicates and filters out `node:` and `bun:` built-in protocols
- `bareImportFind(out_dir, skip_name = '')`: Recursively scans build output `.js` files and returns the first `[rel, pkg_li]` pair that still contains a bare npm package import (returns `null` when all such imports are eliminated)

### Error Codes and Constants

Imported from `@webc.site/compile/const.js`:

- Numeric error codes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Mode constants: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
