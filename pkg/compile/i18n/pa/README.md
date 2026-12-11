# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ਅਤੇ [magic-string](https://www.npmjs.com/package/magic-string) ’ਤੇ ਆਧਾਰਿਤ ਫਰੰਟਐਂਡ ਕੰਪਾਈਲੇਸ਼ਨ-ਟਾਈਮ ਟੂਲ ਲਾਇਬ੍ਰੇਰੀ।

ਤਿੰਨ ਮੁੱਖ ਕੰਪਾਈਲੇਸ਼ਨ ਕਾਰਜ ਪੂਰੇ ਕਰਦੀ ਹੈ: ਕੰਪੋਨੈਂਟਾਂ ਅੰਦਰਲੇ `$i18n` ਕਾਲਾਂ ਨੂੰ ਮੁੜ ਲਿਖਣਾ, `.nt` ਅਨੁਵਾਦ ਐਂਟਰੀਆਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕੰਪੈਕਟ ਭਾਸ਼ਾ ਪੈਕੇਜਾਂ ਵਿੱਚ ਪੈਕ ਕਰਨਾ, ਅਤੇ ਸੋਰਸ ਕੋਡ ਦੀਆਂ ਰਿਲੇਟਿਵ ਤੇ ਥਰਡ-ਪਾਰਟੀ ਪੈਕੇਜ ਨਿਰਭਰਤਾਵਾਂ ਨੂੰ ਸਕੈਨ ਕਰਨਾ।

## ਵਰਤੋਂ

ਡੈਮੋ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) ਤੋਂ ਲਿਆ ਗਿਆ ਹੈ:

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

// $i18n ਕਾਲਬੈਕ ਫੰਕਸ਼ਨ ਨੂੰ ਪ੍ਰੋਡਕਸ਼ਨ-ਤਿਆਰ ਐਰੇ ਇੰਡੈਕਸ ਐਕਸੈਸ ਵਿੱਚ ਬਦਲੋ ਅਤੇ ਸੋਰਸ ਮੈਪ ਜਨਰੇਟ ਕਰੋ
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ਸੋਰਸ ਕੋਡ ਦੇ ਰਿਲੇਟਿਵ ਮੋਡਿਊਲ ਪਾਥਾਂ ਅਤੇ ਥਰਡ-ਪਾਰਟੀ npm ਪੈਕੇਜਾਂ ਦੇ ਨਾਮ ਕੱਢੋ
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ਭਾਸ਼ਾ ਪੈਕ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਬਣਾਓ
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ਨਮਸਤੇ, $[name]\n'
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

## ਇੰਟਰਫੇਸ

### i18nTransform

`@webc.site/compile` ਦੇ ਡਿਫਾਲਟ ਐਂਟਰੀ ਪੁਆਇੰਟ ਤੋਂ ਐਕਸਪੋਰਟ ਕੀਤਾ ਗਿਆ, ਸਿਗਨੇਚਰ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- `@webc.site/i18n` ਤੋਂ ਆਉਣ ਵਾਲੇ `$i18n` ਦੇ ਇੰਪੋਰਟ ਅਤੇ ਕਾਲ ਨੂੰ `i18nReg` (ਪ੍ਰੋਡਕਸ਼ਨ ਮੋਡ) ਜਾਂ `i18nDev` (ਡਿਵੈਲਪਮੈਂਟ ਮੋਡ) ਨਾਲ ਬਦਲੋ
- ਕੈਲਬੈਕ ਨੂੰ ਆਰੋਅ ਫੰਕਸ਼ਨ ਹੋਣਾ ਲਾਜ਼ਮੀ ਹੈ ਅਤੇ ਸਾਰੇ ਫਾਰਮਲ ਪੈਰਾਮੀਟਰ ਸਿਰਫ਼ ਪਛਾਣਕ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ; ਸਕੋਪ ਚੇਨ ਦੇ ਅੰਦਰ ਬਿਨਾਂ ਢੱਕੇ ਗਏ ਪੈਰਾਮੀਟਰ ਰੈਫਰੈਂਸਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਦੁਬਾਰਾ ਲਿਖੋ (ਆਬਜੈਕਟ ਸ਼ੌਰਟਹੈਂਡ ਪ੍ਰਾਪਰਟੀ ਐਕਸਪੈਨਸ਼ਨ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਜਿਵੇਂ `{ hello }` -> `{ hello: _l[0] }`)
- ਵਾਪਸ `{ code, map, changed }` ਕਰੋ; ਜਦੋਂ `$i18n` ਸ਼ਾਮਲ ਨਾ ਹੋਵੇ, ਤਾਂ ਮੂਲ ਰੂਪ ਵਿੱਚ `changed: false` ਵਾਪਸ ਕਰੋ

### ਸੁਤੰਤਰ ਕੰਪੋਨੈਂਟ ਪੈਕੇਜਿੰਗ ਰੂਪਾਂਤਰਣ

ਇਸੇ ਤਰ੍ਹਾਂ `@webc.site/compile` ਦੇ ਡਿਫਾਲਟ ਐਂਟਰੀ ਤੋਂ ਐਕਸਪੋਰਟ ਕਰੋ:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：`$i18n(...)` ਨੂੰ ਇੱਕ ਸੁਤੰਤਰ ESM ਰਨਟਾਈਮ ਕਾਲ `i18nComp(import.meta.url, ...)` ਵਜੋਂ ਮੁੜ ਲਿਖੋ
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：ਪਹਿਲੇ ਪੜਾਅ ਦੇ ਆਉਟਪੁੱਟ ਵਿੱਚੋਂ `cssLoad` ਅਤੇ `../` ਰਿਲੇਟਿਵ ਇੰਪੋਰਟਾਂ ਨੂੰ ਪਬਲਿਸ਼ਿੰਗ ਰੂਟ ਡਾਇਰੈਕਟਰੀ ਸਟਰਕਚਰ ਅਨੁਸਾਰ ਮੁੜ ਲਿਖੋ, ਕੰਪ੍ਰੈੱਸ ਕੀਤਾ CSS ਅਤੇ ਡਿਊਪਲੀਕੇਟ-ਹਟਾਏ `./svg/<hash>.js` ਰਿਫਰੈਂਸ ਸ਼ਾਮਲ ਕਰੋ, ਨਾਲ ਹੀ `./i18n/<comp>/` ਨੂੰ ਰੀਡਾਇਰੈਕਟ ਕਰੋ।

### ਟੂਲ ਅਤੇ ਵਰਜ਼ਨ ਪੜ੍ਹਨਾ

`@webc.site/compile/fs.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `posNorm(path_str)`: POSIX ਪੌਜ਼ਿਟਿਵ ਸਲੈਸ਼ ਪਾਥ ਵਿੱਚ ਇਕਸਾਰ ਬਦਲੋ
- `realDir(path_str)`: ਸਿੰਬੋਲਿਕ ਲਿੰਕ ਨਾਰਮਲਾਈਜ਼ ਕਰਨ ਤੋਂ ਬਾਅਦ ਵਾਸਤਵਿਕ ਡਾਇਰੈਕਟਰੀ ਪਾਥ ਪ੍ਰਾਪਤ ਕਰੋ
- `isDir(path_str)`: ਜਾਂਚੋ ਕਿ ਪਾਥ ਮੌਜੂਦ ਹੈ ਅਤੇ ਡਾਇਰੈਕਟਰੀ ਹੈ ਜਾਂ ਨਹੀਂ
- `sha(input, len = 12, enc = 'base64url')`: ਟ੍ਰੰਕੇਟ ਕੀਤੇ SHA-256 ਡਾਇਜੈਸਟ ਦੀ ਗਣਨਾ ਕਰੋ
- `csvSplit(li)`: ਕੋਮਾ-ਵੱਖ ਕੀਤੀ ਪੈਰਾਮੀਟਰ ਸੂਚੀ ਨੂੰ ਵੰਡੋ ਅਤੇ ਡੁਪਲੀਕੇਟ ਤੇ ਖਾਲੀ ਐਂਟਰੀਆਂ ਹਟਾਓ
- `pkgVerRead(dir, fallback = '0.1.0')`: ਲਕਸ਼ਿਤ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ `package.json` ਦਾ ਵਰਜ਼ਨ ਨੰਬਰ ਪੜ੍ਹੋ

### compileNt

`@webc.site/compile/nt.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ, ਨਿਰਧਾਰਤ ਡਾਇਰੈਕਟਰੀ ਤਹਿਤ `i18n/<ਭਾਸ਼ਾ>/_.nt` ਐਂਟਰੀਆਂ ਨੂੰ ਸਕੈਨ ਕਰੋ ਅਤੇ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ਤੇ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ਰਾਹੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਭਾਸ਼ਾ-ਪੈਕ ਵਿੱਚ ਕੰਪਾਈਲ ਕਰੋ:

- ਕਾਨਫ਼ਿਗਰੇਸ਼ਨ `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` ਸਵੀਕਾਰ ਕਰੋ
- ਡਿਫ਼ੌਲਟ ਐਕਸਪੋਰਟ ESM ਐਰੇ ਅਤੇ ਐਰੋ ਫੰਕਸ਼ਨ ਮੋਡਿਊਲ ਆਊਟਪੁੱਟ ਕਰੋ; ਲੋੜ ਅਨੁਸਾਰ ਨਿਊਨਤਮ HTML ਐਸਕੇਪਿੰਗ ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ ਸ਼ਾਮਲ ਕਰੋ; ਹਰ `manifest` ਐਂਟਰੀ ਵਿੱਚ `lang_li` ਵੀ ਰਿਕਾਰਡ ਕਰੋ
- ਡਿਵੈਲਪਮੈਂਟ ਮੋਡ ਜਾਂ `demo_only` ਮੋਡ ਵਿੱਚ `<comp_key>/<lang>.js` ਅਨੁਸਾਰ ਵੱਖਰੇ ਕੰਪੋਨੈਂਟ/ਡੈਮੋ ਪੈਕੇਜ ਆਊਟਪੁੱਟ ਕਰੋ; ਪ੍ਰੋਡਕਸ਼ਨ ਮੋਡ ਵਿੱਚ ਭਾਸ਼ਾ ਅਨੁਸਾਰ ਮੁੱਖ ਕੰਪੋਨੈਂਟਾਂ ਨੂੰ ਸੰਕਲਿਤ ਕਰੋ ਅਤੇ SHA-256 ਦੇ ਪਹਿਲੇ 12 ਡਿਜ਼ਿਟਾਂ ਦਾ base64url ਫ਼ਾਈਲ ਨਾਮ ਵਜੋਂ ਵਰਤੋ; ਗੁੰਮ ਐਂਟਰੀਆਂ ਲਈ ਸਵੈਚਾਲਿਤ ਤੌਰ 'ਤੇ ਮੂਲ ਭਾਸ਼ਾ ਦੀ ਫਾਲਬੈਕ ਸਮੱਗਰੀ ਵਰਤੋ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ `diag_li` ਵਿੱਚ ਦਰਜ ਕਰੋ
- `{ manifest, asset_li, diag_li }` ਵਾਪਸ ਕਰੋ

### checkNt

`@webc.site/compile/nt.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ, ਸਥਿਰ ਸੰਰਚਨਾ ਅਤੇ ਸਿੰਟੈਕਸ ਦੀ ਪੂਰਵ-ਜਾਂਚ ਚਲਾਓ:

- ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` ਸਵੀਕਾਰ ਕਰੋ
- ਹਰ ਭਾਸ਼ਾ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕੋ `_.nt` ਫ਼ਾਈਲ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ, ਕੀ-ਨਾਮ ਆਈਡੈਂਟੀਫ਼ਾਇਰ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ ਅਤੇ ਮੁੱਲ ਕੇਵਲ ਸਟਰਿੰਗ ਜਾਂ ਸਟਰਿੰਗ ਐਰੇ ਹੋ ਸਕਦੇ ਹਨ, ਨਾਲ ਹੀ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ਵੇਰੀਏਬਲ ਸਲਾਟਾਂ ਦੀ ਵੈਧਤਾ ਜਾਂਚੋ

### ਡਿਪੈਂਡੈਂਸੀ ਸਕੈਨਿੰਗ ਅਤੇ ਜਾਂਚ

`@webc.site/compile/deps.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `importScan(code, file_path = 'input.js')`: ਸਟੈਟਿਕ `import` ਅਤੇ ਲਿਟਰਲ ਡਾਇਨਾਮਿਕ `import()` ਨੂੰ ਪਾਰਸ ਕਰੋ, `{ rel_li, pkg_li }` ਵਾਪਸ ਕਰੋ; ਡੁਪਲੀਕੇਟਾਂ ਨੂੰ ਸਵੈਚਾਲਿਤ ਤੌਰ 'ਤੇ ਹਟਾਓ ਅਤੇ `node:` ਤੇ `bun:` ਬਿਲਟ-ਇਨ ਪ੍ਰੋਟੋਕੋਲਾਂ ਨੂੰ ਫ਼ਿਲਟਰ ਕਰੋ
- `bareImportFind(out_dir, skip_name = '')`: ਬਿਲਡ ਆਊਟਪੁੱਟ ਦੀਆਂ `.js` ਫ਼ਾਈਲਾਂ ਨੂੰ ਰਿਕਰਸਿਵ ਤੌਰ 'ਤੇ ਸਕੈਨ ਕਰੋ, ਨੰਗੇ npm ਪੈਕੇਜ ਇੰਪੋਰਟ ਵਾਲਾ ਪਹਿਲਾ `[rel, pkg_li]` ਵਾਪਸ ਕਰੋ (ਜੇ ਸਾਰੇ ਹਟਾ ਦਿੱਤੇ ਜਾਣ ਤਾਂ `null` ਵਾਪਸ ਕਰੋ)

### ਤਰੁੱਟੀ ਕੋਡ ਅਤੇ ਸਥਿਰਾਂਕ

`@webc.site/compile/const.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- ਸੰਖਿਆਤਮਕ ਤਰੁੱਟੀ ਕੋਡ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- ਮੋਡ ਸਥਿਰਾਂਕ: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`
