# @webc.site/compile

Analiza JS con OXC, identifica las vinculaciones de importación con eslint-scope y reescribe el código fuente con MagicString para generar mapas de origen.

Cumple tres tareas de compilación esenciales: reescribir las llamadas a `$i18n` dentro de los componentes, validar y empaquetar las entradas de traducción `.nt` en un paquete de idioma compacto, y escanear las dependencias de módulos relativos y de paquetes de terceros en el código fuente.

## Uso

Demostración extraída de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Hola,'],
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

Importa desde `@webc.site/compile`. El compilador reconoce `$i18n` importado relativamente desde `$i18n/_.js` y admite alias de importación. Los parámetros o variables locales con el mismo nombre dentro de funciones anidadas se conservan tal cual. Las macros solo pueden llamarse directamente y reciben una función de flecha. Asignar una macro a otra variable, pasarle múltiples argumentos reales o usar desestructuración activará `ERR_MACRO_ARG`. Los nombres de los argumentos deben aparecer en el diccionario de origen.

- En `i18nFile(code, file_path, root, from_lang, options)`, `code` es el código fuente del módulo, `file_path` es la ruta absoluta del módulo, `root` es el directorio raíz del componente y `from_lang` es el idioma de origen. `options` incluye `mode`, `manifest` y `demo_manifest`; `mode` puede ser `dev`, `prod` o `comp`, y los dos últimos son los manifiestos generados por `compileNt`. Si no hay macros importadas, devuelve `undefined` y el llamador conserva el texto original. Al encontrar una macro, devuelve `{ code, map }`. En el modo de componente independiente `comp` no se genera mapa de origen, por lo que `map` es `null`.
- El compilador busca el diccionario de origen hacia arriba desde el módulo actual, hasta llegar a `demo/` o
- El modo de desarrollo `dev` valida los nombres de clave directamente con el diccionario de origen, los desestructura por nombre de clave e importa automáticamente `i18nDev` desde `$i18n/dev.js`. La actualización en caliente permite ajustar el orden de las entradas. `devLangCode` solo compila el componente y el idioma solicitados.
- Las devoluciones de llamada de producción se desestructuran según el índice numérico del diccionario de origen. Si el índice de `copy` es 0 y el de `failed` es 2, la devolución de llamada `(failed, copy) => …` se compila como `({2:failed,0:copy}) => …`.
- El modo de producción `prod` genera `i18nReg` a partir de `manifest` y `i18nDemo` para la demostración en línea a partir de `demo_manifest`. El modo de componente independiente `comp` utiliza `i18nComp(import.meta.url, …)` para localizar el propio paquete de idioma del componente.

Funciones auxiliares para la compilación de idiomas importadas desde `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: lee el diccionario de origen del componente y las entradas del idioma especificado, y devuelve el código del módulo del paquete de idioma del modo de desarrollo. Si falta el idioma de destino, se utiliza el idioma de origen como valor predeterminado.
- `compRead(dir, from_lang)`: lee todos los idiomas del componente y devuelve `{ keys, lang_li, fb_li, lang_map }`; si no existe el diccionario de origen, devuelve `undefined`. `keys` es un mapeo de nombres de clave a índices numéricos y `lang_map` es un mapeo de idioma a objeto de diccionario.

### Publicación de componentes independientes

`webc dl` lee directamente el diccionario propio de cada componente y reutiliza `compAssets` para generar los paquetes de idioma, evitando el escaneo recursivo y la inclusión de entradas de subdirectorios.

Se importa `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` desde `@webc.site/compile/pub.js`. `code` es el código fuente del módulo a publicar, `comp` es el nombre del componente (si se omite, se trata como bloque compartido), `min_css` es el texto de estilo que se incrusta en la llamada a `cssLoad` y `svg_hash_li` es la lista de hashes de SVG compartidos que deben importarse en la cabecera del módulo. La función devuelve la cadena de código fuente reescrita: convierte las rutas relativas de la versión descargable a rutas de CDN, inyecta el CSS y los SVG compartidos y orienta la llamada importada de `i18nComp` hacia `./i18n/<comp>/`.

La configuración predeterminada global del componente se coloca en `default.js` del mismo directorio. `webc dl` conserva el código fuente editable y recopila sus dependencias; `webc pub` publica el punto de entrada como `组件名.default.js` y reescribe simultáneamente las importaciones relativas a `./_.js` y a otros componentes.

### Utilidades de archivos y tipos

Importado desde `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: convierte uniformemente a rutas con barras diagonales de POSIX; si la cadena está vacía, devuelve `'.'`.
- `realDir(path_str)`: normaliza y resuelve la ruta real del directorio tras seguir los enlaces simbólicos; si la ruta no existe, devuelve la ruta absoluta resuelta.
- `isDir(path_str)`: comprueba si la ruta existe y es un directorio.
- `isPathIn(parent, child)`: comprueba si `child` está dentro de `parent` o es idéntico a `parent`.
- `dirClean(dir)`: elimina recursivamente el directorio y vuelve a crearlo vacío.
- `fileCopy(src, dst)`: crea el directorio padre de destino y copia el archivo.
- `sha(input, len = 12, enc = 'base64url')`: calcula un resumen SHA-256 truncado.
- `csvSplit(li = [])`: divide una lista de parámetros separados por comas, eliminando duplicados y valores vacíos.
- `pkgVerRead(dir, fallback = '0.1.0')`: lee el número de versión de `package.json` en el directorio especificado.

Se importan `attrEsc(val)`, `htmlEsc(val)` y `xmlEsc(val)` desde `@webc.site/compile/escape.js`, para escapar respectivamente valores de atributo, texto HTML y texto XML. Las tres escapan `&`, `<`, `>` y `"`; las dos últimas escapan además la comilla simple como `&#39;` y `&apos;` respectivamente.

Importe las funciones de comprobación de tipos `isStr(val)`, `isArr(val)`, `isBuf(val)` e `isObj(val)` desde `@webc.site/compile/type.js`. Estas determinan los tipos básicos según el constructor, sin emplear `typeof` ni realizar comprobaciones entre realms.

### Utilidades de escaneo y AST

Se importan desde `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Devuelve una lista con los nombres de los subdirectorios del directorio especificado, ordenados por nombre y omitiendo los que comienzan con un punto.
- `walkFiles(dir, skip_name = '')`: Devuelve recursivamente todas las rutas de archivos dentro del directorio especificado, permitiendo omitir un elemento de nivel superior con el nombre indicado.
- `compScan(ui_root)`: escanea los directorios de componentes que contienen `_.js` o `_.styl` y devuelve una lista de objetos `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: combina los códigos de idioma de los componentes y de los directorios adicionales y devuelve una lista ordenada y sin duplicados. Se puede pasar `comp_li` para reutilizar resultados existentes de `compScan`.

Importar desde `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: analiza ESM mediante oxc y devuelve el AST del programa. En caso de error de sintaxis, lanza `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: recorre el AST como un `Visitor` de oxc, donde `handlers` usa los tipos de nodo como claves.

### compileNt

Importar `compileNt` y `checkNt` desde `@webc.site/compile/nt.js`. La lista de directorios se pasa como primer argumento. Cada llamada lee la configuración de forma independiente y permite compilación concurrente.

`await compileNt(dir_li, options)` escanea las entradas `i18n/<idioma>/_.nt` en los directorios especificados y las compila en paquetes de idioma mediante [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) y [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Se pueden omitir `options`. Por defecto, `cwd` toma el directorio de trabajo actual, `from_lang` es `zh`, `mode` es `prod` y `suffix` es `.js`.
- `accept(dir)` decide si se debe escanear un directorio antes de entrar en él. Si se pasa `dict_map`, se conservan los diccionarios ya analizados por directorio para reutilizarlos en la misma compilación. El sitio nombra los recursos según su contenido final en bytes; establezca `suffix: null` para omitir el cálculo del hash del nombre de archivo intermedio.
- Por defecto, se omiten las demostraciones. Use `include_demo: true` para incluirlas o `demo_only: true` para compilar solo demostraciones. En el modo de solo demostraciones, se permite que no existan diccionarios de demostración y se devuelve una lista de inventario vacía y una lista de recursos vacía. En otros modos, si no se encuentra el diccionario de origen, se produce un error.
- Genera módulos ESM e incluye la escapado de HTML según sea necesario. Cada entrada de `manifest` contiene el identificador del componente `id`, el mapeo de nombres de claves a índices `keys` y la lista de idiomas `lang_li`. El diccionario conserva todas las claves del idioma de origen, ordenadas según el archivo de origen.
- `dev` genera objetos con nombres de claves por componente y permite insertar y reordenar entradas durante las actualizaciones en caliente. `comp` genera arreglos que se leen por índice para componentes independientes y demostraciones en línea. En ambos casos, la ruta del archivo es `<comp_key>/<lang>.js`.
- `prod` agrupa los arreglos de componentes principales por idioma y utiliza los 12 primeros caracteres base64url de un SHA-256 como nombre de archivo; las entradas faltantes se rellenan automáticamente con el idioma de origen y se registran en `diag_li`
- Devuelve `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` comprueba los diccionarios de los componentes y de las demostraciones. Si se omite el directorio de trabajo, se utiliza el directorio actual. Si se omite el idioma de origen, se comprueban todos los idiomas; si se especifica uno, solo se comprueba ese idioma.

- Exige que cada directorio de idioma contenga como máximo un único archivo `_.nt`, que los nombres de clave cumplan las convenciones de identificadores y que los valores sean exclusivamente cadenas o arrays de cadenas, y valida la legalidad de los slots de variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneo y comprobación de dependencias

Importa desde `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` devuelve la ruta relativa, el nombre completo del módulo, si hay exportaciones y si hay una exportación por defecto. Identifica las importaciones estáticas, las reexportaciones y las importaciones dinámicas que usan cadenas o cadenas de plantilla sin interpolación.
- `importScan(code, file_path = 'input.js')`: analiza `import` estáticos y `import()` dinámicos literales, devuelve `{ rel_li, pkg_li }`, elimina duplicados y filtra los protocolos integrados `node:` y `bun:`

Importar `depGraph` y `depWalk` desde `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` enumera los directorios raíz de componentes locales y externos. `alias_root` es el directorio al que apunta `@webc.site/ui/`. Los enlaces simbólicos conservan las rutas lógicas dentro del proyecto.
- `scan(file)` analiza cada archivo solo una vez por compilación, conserva la información de referencias y exportaciones, y libera el árbol de sintaxis. `expand(spec, follow)` puede completar con los archivos correspondientes a módulos virtuales y alias de frameworks.
- `dependencies(dir, demo = false, entry_li = [])` escanea el directorio y las entradas adicionales, y devuelve un mapeo de los directorios de componentes a rutas intermedias. Por defecto omite los directorios de demostración; los archivos de demostración importados explícitamente siguen participando en la comprobación.
- `depWalk` llama a `check(dir, chain)` al llegar a cada directorio nuevo. Los resultados se ordenan con las dependencias primero. El escaneo cubre importaciones estáticas, reexportaciones, importaciones dinámicas, direcciones de recursos, estilos e inclusiones de plantillas. Las importaciones dinámicas no literales deben marcarse explícitamente como de carga en tiempo de ejecución.

### Herramientas para recursos SVG

- `@webc.site/compile/svgDataUrl.js` exporta por defecto `svgDataUrl(source)`: comprime espacios en blanco y comillas de SVG sencillos y devuelve una URL `data:image/svg+xml,` lista para escribirse directamente en CSS. Si contiene texto, CDATA o comillas mixtas, se conserva la estructura original.
- `@webc.site/compile/svgShare.js` exporta por defecto `svgShare(css_map, share)`: `css_map` es un mapeo de claves de recursos a texto CSS. `share(hash, definition, owner_set)` recibe el hash de una definición SVG compartida, la definición de la variable `--w_<hash>` y el conjunto de claves de recursos que la poseen. Cuando un único recurso la reutiliza, la definición se queda en su propia hoja de estilos; cuando varios recursos la comparten, se delega su gestión a la función de devolución. La función modifica `css_map` in situ.

### Códigos de error y constantes

Importado desde `@webc.site/compile/const.js`:

- Códigos de error numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
