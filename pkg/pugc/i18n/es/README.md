# Compilación isomorfa de Pug y actualización incremental del DOM

Compila las plantillas Pug en una función de renderizado HTML para el servidor y un módulo de actualización granular del DOM para el navegador. El producto para el navegador no incluye el analizador de Pug y solo depende de un entorno de ejecución ligero.

## Uso

Demostración extraída de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// La misma plantilla Pug genera simultáneamente HTML para el servidor y un módulo de actualización incremental para el navegador
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['componente', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfaz

### ssrCompile

Importa `ssrCompile` y `ssrCompileFile` desde `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compila el código fuente de Pug y devuelve una función de renderizado `(...args) => html`. `filename` se usa para resolver `include` relativos, `basedir` es el directorio base de las rutas de inclusión y `param_li` define los nombres de los parámetros de la función de renderizado.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` lee y compila directamente el archivo de plantilla. Si `basedir` está vacío, se utiliza el directorio donde se encuentra la plantilla.
- Los parámetros predeterminados son `['p', 's', 'c', 'h']`; en la plantilla puedes extraer los datos de la página con `- const [...] = p`. El texto y los atributos dinámicos se escapan automáticamente; `!=` emite HTML sin procesar. Se admiten etiquetas, atributos, condiciones, `each` e `include`.
- La función generada solo depende de funciones auxiliares del entorno de ejecución y no carga el módulo de Pug. Si el análisis de la plantilla falla, se lanza `ERR_PUGC_PARSE`; si se encuentra un tipo de nodo no compatible, se lanza `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importa `domCompile` y `domCompileFile` desde el punto de entrada predeterminado `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compila la plantilla en una cadena de módulo ESM independiente. `filename` y `basedir` se usan para resolver `include`, `rt_spec` especifica el descriptor del módulo de tiempo de ejecución y `param_sig` define la firma de parámetros de la función exportada por defecto.
- El módulo exporta por defecto `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` es un fragmento de documento insertable directamente en la página, `node_li` contiene los nodos de estructura estática, `patch(...args)` actualiza in situ el texto, los atributos, las condiciones y las listas, y `unmount()` limpia los nodos hijos.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` lee y compila el archivo de plantilla. Si `basedir` está vacío, se utiliza el directorio donde se encuentra la plantilla.
- Tras la compilación, las listas reutilizan los nodos según su clave; no se usa un DOM virtual y el entorno de ejecución solo importa funciones auxiliares.

### pugAstParse y pugFileParse

Importa `pugAstParse` y `pugFileParse` desde `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analiza la cadena de código fuente y expande los `include` mediante `pug-load`. Devuelve el AST de Pug aplanado y, si el análisis falla, lanza `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` lee y analiza el archivo de plantilla. Si `basedir` está vacío, `pug-load` utiliza el directorio donde se encuentra la plantilla.

### Ayudas para atributos y condiciones

Importa desde `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escapa texto y valores de atributos HTML.
- `attrHtml(name, val)`: Genera un fragmento de atributo HTML individual. `null`, `undefined` y `false` devuelven una cadena vacía; `true` solo emite el nombre del atributo; cualquier otro valor se escapa y se encierra entre comillas dobles.
- `attrParts(attr_li = [], strip_key = false)`: Divide una lista de atributos `{ name, val }` en fragmentos estáticos y expresiones dinámicas, devolviendo `[parts, dynamic_class_li]` y conservando el orden de los atributos. `strip_key` omite el atributo `key`.

Importa `condChain(node)` desde `@webc.site/pugc/analyze.js`: expande los nodos de condición anidados de Pug en `[[test, block], ...]`. La rama `else` final utiliza una cadena vacía como expresión de prueba.

### Entorno de ejecución y constantes

- `@webc.site/pugc/rt.js` proporciona `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` y `$rmBlock`, utilizadas por los productos compilados.
- `$tpl(html)` devuelve una función que clona el fragmento y, al invocarse, devuelve `[frag, node_li]`. `$f(node)` y `$n(node)` leen el primer nodo hijo y el siguiente nodo hermano, respectivamente. `$t(node, val)` actualiza el texto, `$a(el, key, val)` actualiza un atributo, `$cls(...parts)` combina nombres de clases, `$c(el, val)` establece `className` y `$h(el, html)` inserta HTML de confianza.
- `$if(anchor, branch_li)` devuelve `[update, unmount]`; `update(index, arg_li)` alterna en el lugar original y reutiliza la rama condicional; cada elemento de `branch_li` es una función que devuelve una instancia de renderizado. `$each(anchor, itemMake, keyFn)` devuelve `[update, unmount]`; `update(list, outer_li)` reutiliza elementos de la lista por clave; `keyFn(item, index)` usa el índice cuando se omite. `$rmBlock(node_li, un_li)` ejecuta las funciones de limpieza en secuencia y elimina la lista de nodos.
- `@webc.site/pugc/const.js` exporta `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` y `VOID_TAG_SET`.
- Los códigos de instrucción de compilación `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) y `OP_EACH` (6) se utilizan para transmitir la representación intermedia entre `analyze.js` y `dom.js`.
