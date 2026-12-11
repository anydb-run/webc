# @webc.site/compile

Biblioteca de herramientas de tiempo de compilación para el front end basada en [oxc-parser](https://www.npmjs.com/package/oxc-parser) y [magic-string](https://www.npmjs.com/package/magic-string).

Cumple tres tareas de compilación esenciales: reescribir las llamadas a `$i18n` dentro de los componentes, validar y empaquetar las entradas de traducción `.nt` en un paquete de idioma compacto, y escanear las dependencias de módulos relativos y de paquetes de terceros en el código fuente.

## Uso

Demostración extraída de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Convierte las funciones callback de $i18n en accesos por índice de array en modo de producción y genera un source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrae las rutas de módulos relativos y los nombres de paquetes npm de terceros del código fuente
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valida y construye el paquete de idioma Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: hola, $[name]\n'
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

Exportado desde la entrada predeterminada de `@webc.site/compile`, con la firma `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Reemplaza las importaciones y llamadas a `$i18n` de `@webc.site/i18n` por `i18nReg` (modo de producción) o `i18nDev` (modo de desarrollo)
- Valida que el callback sea una función flecha y que los parámetros formales sean identificadores puros, reescribiendo de forma segura las referencias a parámetros no oscurecidos dentro de la cadena de ámbito (admite la expansión de propiedades abreviadas de objeto como `{ hello }` -> `{ hello: _l[0] }`)
- Devuelve `{ code, map, changed }`; si no hay `$i18n` involucrado, devuelve `changed: false` sin modificaciones

### Transformación de empaquetado de componentes independientes

También exportado desde la entrada predeterminada de `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: reescribe `$i18n(...)` como una llamada en tiempo de ejecución ESM independiente `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: reescribe `cssLoad` y las importaciones relativas `../` del producto de la primera etapa hacia la estructura del directorio raíz de publicación, inyecta CSS comprimido y referencias deduplicadas `./svg/<hash>.js` y redirige `./i18n/<comp>/`

### Lectura de herramientas y versiones

Importado desde `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: normaliza a rutas POSIX con barra diagonal
- `realDir(path_str)`: resuelve la ruta de directorio real tras seguir los enlaces simbólicos
- `isDir(path_str)`: determina si la ruta existe y es un directorio
- `sha(input, len = 12, enc = 'base64url')`: calcula un resumen SHA-256 truncado
- `csvSplit(li)`: divide una lista de parámetros separados por comas, elimina duplicados y valores vacíos
- `pkgVerRead(dir, fallback = '0.1.0')`: lee el número de versión de `package.json` en el directorio especificado

### compileNt

Importado desde `@webc.site/compile/nt.js`, escanea las entradas `i18n/<idioma>/_.nt` en el directorio especificado y las compila en paquetes de idioma mediante [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) y [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Acepta la configuración `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- El export por defecto es un array ESM con módulos de funciones de flecha; incluye un escape HTML mínimo según sea necesario; cada entrada de `manifest` registra también `lang_li`
- En modo de desarrollo o `demo_only`, genera paquetes independientes de componentes/demos según `<comp_key>/<lang>.js`; en modo de producción, agrupa los componentes principales por idioma y usa los primeros 12 caracteres del SHA-256 codificados en base64url como nombre de archivo. Las entradas faltantes se rellenan automáticamente con el idioma de origen y se registran en `diag_li`
- Devuelve `{ manifest, asset_li, diag_li }`

### checkNt

Importado desde `@webc.site/compile/nt.js`, ejecuta precomprobaciones de estructura estática y sintaxis:

- Acepta la configuración `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Exige que cada directorio de idioma contenga como máximo un único archivo `_.nt`, que los nombres de clave cumplan las convenciones de identificadores y que los valores sean exclusivamente cadenas o arrays de cadenas, y valida la legalidad de los slots de variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneo y comprobación de dependencias

Importar desde `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analiza `import` estáticos y `import()` dinámicos literales, devuelve `{ rel_li, pkg_li }`, elimina duplicados y filtra los protocolos integrados `node:` y `bun:`
- `bareImportFind(out_dir, skip_name = '')`: escanea recursivamente los archivos `.js` del producto de compilación y devuelve el primer `[rel, pkg_li]` que aún contenga importaciones de paquetes npm sin resolver (devuelve `null` si se eliminan todas)

### Códigos de error y constantes

Importado desde `@webc.site/compile/const.js`:

- Códigos de error numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
