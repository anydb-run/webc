# Compilación isomorfa de Pug e actualización incremental do DOM

Compila as plantillas Pug nunha función de renderizado HTML para o servidor e nun módulo de actualización granular do DOM para o navegador. O produto para o navegador non inclúe o analizador de Pug, senón que depende unicamente dun tempo de execución lixeiro.

## Uso

Exemplo tomado de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// A mesma plantilla Pug xera simultaneamente HTML para o servidor e un módulo de actualización incremental para o navegador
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

## Interfaze

### ssrCompile

Importa `ssrCompile` e `ssrCompileFile` desde `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compila o código fonte de Pug e devolve unha función de renderizado `(...args) => html`. `filename` úsase para resolver `include` relativos; `basedir` é o directorio base para as rutas de inclusión, e `param_li` especifica os nomes dos parámetros da función de renderizado.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` l e compila directamente o ficheiro de plantilla; se `basedir` está baleiro, utilízase o directorio onde se atopa a plantilla.
- Os parámetros predeterminados son `['p', 's', 'c', 'h']` e pódense extraer os datos da páxina na plantilla mediante `- const [...] = p`. O texto e os atributos dinámicos escápanse automaticamente; `!=` emite HTML sen procesar. Admite etiquetas, atributos, condicións, `each` e `include`.
- A función de xeración só depende das funcións auxiliares de tempo de execución e non carga ningún módulo de Pug. Se a análise da plantilla falla, lánzase `ERR_PUGC_PARSE`; se se atopa un tipo de nodo aínda non admitido, lánzase `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importa `domCompile` e `domCompileFile` desde a entrada predeterminada `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compila a unha cadea de módulo ESM independente. `filename` e `basedir` úsanse para resolver `include`; `rt_spec` especifica o descritor do módulo de tempo de execución; `param_sig` especifica a sinatura dos parámetros da función exportada por defecto polo módulo.
- O módulo exporta por defecto `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` é un fragmento de documento que se pode inserir directamente na páxina; `node_li` son os nodos esqueleto estáticos; `patch(...args)` actualiza no sitio o texto, os atributos, as condicións e as listas; `unmount()` limpa os nodos fillos.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` le e compila o ficheiro de plantilla; se `basedir` está baleiro, utilízase o directorio onde se atopa a plantilla.
- Tras compilar as listas, os nodos reutilízanse por clave; non hai DOM virtual e en tempo de execución só se importan funcións auxiliares.

### pugAstParse e pugFileParse

Importa `pugAstParse` e `pugFileParse` desde `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analiza a cadea de código fonte e expande `include` mediante `pug-load`; devolve o AST de Pug aplanado; se a análise falla, lánzase `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` le e analiza o ficheiro de plantilla; se `basedir` está baleiro, `pug-load` utiliza o directorio onde se atopa a plantilla.

### Axudas para atributos e condicións

Importa desde `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escapa texto HTML e valores de atributos.
- `attrHtml(name, val)`: xera un fragmento de atributo HTML individual. `null`, `undefined` e `false` devolven unha cadea baleira; `true` só emite o nome do atributo; os demais valores escápanse e escríbense entre comillas.
- `attrParts(attr_li = [], strip_key = false)`: divide unha lista de atributos `{ name, val }` en fragmentos estáticos e expresións dinámicas; devolve `[parts, dynamic_class_li]` conservando a orde dos atributos. Se `strip_key` é verdadeiro, omítese o atributo `key`.

Importa `condChain(node)` desde `@webc.site/pugc/analyze.js`: expande os nodos condicionais anidados de Pug en `[[test, block], ...]`; a rama `else` final utiliza unha cadea baleira como expresión de proba.

### Tempo de execución e constantes

- `@webc.site/pugc/rt.js` fornece `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` e `$rmBlock` para uso polos produtos de compilación.
- `$tpl(html)` devolve unha función que clona o fragmento; ao chamala, retorna `[frag, node_li]`. `$f(node)` e `$n(node)` leen o primeiro nodo fillo e o seguinte nodo irmán, respectivamente. `$t(node, val)` actualiza o texto; `$a(el, key, val)` actualiza un atributo; `$cls(...parts)` combina nomes de clases; `$c(el, val)` establece `className`; `$h(el, html)` establece HTML de confianza.
- `$if(anchor, branch_li)` devolve `[update, unmount]`, `update(index, arg_li)` alterna na posición orixinal e reutiliza a rama condicional, cada elemento de `branch_li` é unha función que devolve unha instancia de renderización. `$each(anchor, itemMake, keyFn)` devolve `[update, unmount]`, `update(list, outer_li)` reutiliza os elementos da lista segundo a clave, cando se omite `keyFn(item, index)` úsase o índice. `$rmBlock(node_li, un_li)` executa sucesivamente as funcións de limpeza e elimina a lista de nós.
- `@webc.site/pugc/const.js` exporta `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` e `VOID_TAG_SET`.
- Os códigos de instrución de compilación `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5）e `OP_EACH`（6）úzanse para transmitir a representación intermedia entre `analyze.js` e `dom.js`.
