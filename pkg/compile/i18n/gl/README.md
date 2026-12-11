# @webc.site/compile

Biblioteca de ferramentas de compilación en tempo de precompilación para frontend baseada en [oxc-parser](https://www.npmjs.com/package/oxc-parser) e [magic-string](https://www.npmjs.com/package/magic-string).

Realiza tres tarefas principais de compilación: reescribir as chamadas a `$i18n` dentro dos compoñentes, validar e empaquetar as entradas de tradución `.nt` en paquetes linguísticos compactos, e escanear as dependencias de paquetes relativos e de terceiros no código fonte.

## Uso

O exemplo procede de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Converte as funcións de devolución de chamada de `$i18n` en accesos por índice a arrays en modo produción e xera un source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrae as rutas de módulos relativos e os nomes de paquetes npm de terceiros do código fonte
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validar e construír o paquete de idioma Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Ola, $[name]\n'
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

## Interfaz

### i18nTransform

Exportado por defecto desde a entrada principal de `@webc.site/compile`, coa sinatura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Substitúe as importacións e chamadas a `$i18n` procedentes de `@webc.site/i18n` por `i18nReg` (modo produción) ou `i18nDev` (modo desenvolvemento)
- Valida que a devolución de chamada sexa necesariamente unha función frecha e que todos os seus parámetros sexan identificadores puros; reescribe de maneira segura as referencias a parámetros non ocultadas dentro da cadea de ámbitos (admite a expansión abreviada de propiedades de obxectos, como `{ hello }` -> `{ hello: _l[0] }`)
- Devolve `{ code, map, changed }`; se non se trata ningún `$i18n`, devolve tal cal `changed: false`

### Transformación e empaquetado independente de compoñentes

Exportado igualmente desde a entrada principal de `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: reescribe `$i18n(...)` como unha chamada independente en tempo de execución ESM a `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: reescribe os `cssLoad` e as importacións relativas `../` do produto do primeiro paso para adaptalos á estrutura do directorio raíz de publicación; inxecta CSS comprimido e referencias deduplicadas a `./svg/<hash>.js`, e redirixe `./i18n/<comp>/`

### Lectura de ferramentas e versións

Importado desde `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converte uniformemente a rutas con barras POSIX
- `realDir(path_str)`: normaliza e resolve a ruta real do directorio tras procesar os enlaces simbólicos
- `isDir(path_str)`: comprueba se a ruta existe e é un directorio
- `sha(input, len = 12, enc = 'base64url')`：calcula un resumo SHA-256 truncado
- `csvSplit(li)`：divide unha lista de parámetros separada por comas, eliminando duplicados e entradas baleiras
- `pkgVerRead(dir, fallback = '0.1.0')`：lee a versión do `package.json` no directorio de destino

### compileNt

Importado desde `@webc.site/compile/nt.js`; escanea as entradas `i18n/<idioma>/_.nt` do directorio especificado e compílasas en paquetes linguísticos mediante [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Acepta a configuración `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Exporta por defecto un array ESM e módulos de funcións de frecha; inclúe, segundo as necesidades, unha escapada HTML mínima; cada entrada de `manifest` rexistra tamén `lang_li`
- En modo de desenvolvemento ou `demo_only`, xera paquetes independentes de compoñentes/demostracións como `<comp_key>/<lang>.js`; en modo de produción, agrupa os compoñentes principais por idioma e usa os 12 primeiros caracteres base64url do SHA-256 como nome de ficheiro; as entradas ausentes rechénanse automaticamente co idioma orixe e rexístranse en `diag_li`
- Devolve `{ manifest, asset_li, diag_li }`

### checkNt

Importado desde `@webc.site/compile/nt.js`; executa unha comprobación previa da estrutura estática e da sintaxe:

- Acepta a configuración `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Impón que cada directorio de idioma conteña como máximo un único ficheiro `_.nt`, que os nomes das claves cumpran as normas dos identificadores e que os valores se limiten a cadeas ou arrays de cadeas; ademais, comprueba a validez dos espazos de variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneo e comprobación de dependencias

Importa desde `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：analiza `import` estáticos e `import()` dinámicos escritos como literais, e retorna `{ rel_li, pkg_li }`; elimina automaticamente duplicados e filtra os protocolos integrados `node:` e `bun:`
- `bareImportFind(out_dir, skip_name = '')`：escanea recursivamente os ficheiros `.js` do produto de compilación e retorna o primeiro `[rel, pkg_li]` que aínda conteña importacións de paquetes npm sen resolver (se se eliminan todas, retorna `null`)

### Códigos de erro e constantes

Importado desde `@webc.site/compile/const.js`:

- Códigos de erro numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
