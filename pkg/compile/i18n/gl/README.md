# @webc.site/compile

Usa OXC para analizar JS, eslint-scope para identificar as ligazóns de importación e MagicString para reescribir o código fonte e xerar mapas de orixe.

Realiza tres tarefas principais de compilación: reescribir as chamadas a `$i18n` dentro dos compoñentes, validar e empaquetar as entradas de tradución `.nt` en paquetes linguísticos compactos, e escanear as dependencias de paquetes relativos e de terceiros no código fonte.

## Uso

O exemplo procede de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Ola,'],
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

## Interfaz

### i18nFile

Impórtase desde `@webc.site/compile`. O compilador identifica `$i18n` importado de forma relativa dende `$i18n/_.js` e admite alias de importación. Dentro dunha función interna, os parámetros ou variables locais co mesmo nome manteñen o seu nome orixinal. As macros só se poden chamar directamente e reciben unha función frecha. Asignar unha macro a outra variable, pasarlle múltiples argumentos reais ou usar desestruturación na sinatura activa `ERR_MACRO_ARG`. Os nomes dos parámetros deben aparecer no dicionario orixinal.

- `i18nFile(code, file_path, root, from_lang, options)`  recibe `code` como o código fonte do módulo, `file_path` como o camiño absoluto do módulo, `root` como o directorio raíz do compoñente e `from_lang` como o idioma de orixe. `options` inclúe `mode`, `manifest` e `demo_manifest`; `mode` pode ser `dev`, `prod` ou `comp`, e os dous últimos son os manifes xerados por `compileNt`. Se non se importa ningunha macro, devolve `undefined` e o chamador mantén o texto orixinal. Cando se atopa unha macro, devolve `{ code, map }`. No modo de compoñente independente `comp` non se xera ningún mapa de orixe, polo que `map` é `null`.
- O compilador busca o dicionario de orixe ascendendo desde o módulo actual, ata chegar a `demo/` ou ao directorio raíz do proxecto. Os módulos auxiliares situados nos puntos de entrada dos compoñentes e nos seus subdirectorios seguen a mesma regra.
- No modo de desenvolvemento `dev`, compróbanse directamente os nomes das claves co dicionario de orixe e desestrutúranse segundo eses nomes. Importa automaticamente `i18nDev` desde `$i18n/dev.js`. As actualizacións en quente permiten reordenar as entradas. `devLangCode` só compila o compoñente e o idioma solicitados.
- As funcións de retorno de chamada de produción desestrutúranse segundo os índices numéricos do dicionario de orixe. Se `copy` ten o índice 0 e `failed` o 2, a función de retorno `(failed, copy) => …` compílase como `({2:failed,0:copy}) => …`.
- O modo de produción `prod` xera `i18nReg` a partir de `manifest` e `i18nDemo` para as demostracións en liña a partir de `demo_manifest`. O modo de compoñente independente `comp` utiliza `i18nComp(import.meta.url, …)` para localizar o propio paquete de idioma do compoñente.

Desde `@webc.site/compile/intl/compile.js` importan as funcións auxiliares de compilación de idiomas:

- `devLangCode(comp_dir, from_lang, lang)`: le o dicionario de orixe do compoñente e as entradas do idioma especificado, e devolve o código do módulo do paquete de idioma para o modo de desenvolvemento. Se falta o idioma de destino, utilízase como alternativa o idioma de orixe.
- `compRead(dir, from_lang)`: le todos os idiomas do compoñente e devolve `{ keys, lang_li, fb_li, lang_map }`. Se non hai dicionario de orixe, devolve `undefined`. `keys` é un mapeo dos nomes das claves aos seus índices numéricos, e `lang_map` é un mapeo dos idiomas aos seus obxectos de dicionario.

### Publicación de compoñentes independentes

`webc dl` le directamente os dicionarios propios de cada compoñente e reutiliza `compAssets` para xerar os paquetes de idioma, evitando escaneos recursivos e a inclusión accidental de entradas de subdirectorios.

Importa desde `@webc.site/compile/pub.js` a función `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` é o código fonte do módulo que se vai publicar, `comp` é o nome do compoñente —se se omite, trátase como un bloque compartido—, `min_css` é o texto de estilos que se incrusta na chamada a `cssLoad` e `svg_hash_li` é a lista de hashes de SVG compartidos que se deben importar no cabeceiro do módulo. A función devolve o código fonte modificado: substitúe os camiños relativos da versión descargada por camiños CDN, inxecta o CSS e os SVG compartidos, e redirixe as chamadas a `i18nComp` importadas cara a `./i18n/<comp>/`.

A configuración global por defecto do compoñente sitúase en `default.js` dentro do mesmo directorio. `webc dl` conserva o código fonte editable e recolle as súas dependencias, mentres que `webc pub` publica o punto de entrada como `nome_do_compoñente.default.js` e actualiza simultaneamente as importacións relativas a `./_.js` e a outros compoñentes.

### Ferramentas de ficheiros e tipos

Importado desde `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converte uniformemente o camiño a notación POSIX con barras diagonais; se a cadea está baleira, devolve `'.'`.
- `realDir(path_str)`: normaliza o camiño real do directorio tras resolver os enlaces simbólicos. Se o camiño non existe, devolve o camiño absoluto resultante da resolución.
- `isDir(path_str)`: comprueba se o camiño existe e é un directorio.
- `isPathIn(parent, child)`: comprueba se `child` está dentro de `parent` ou é idéntico a `parent`.
- `dirClean(dir)`: elimina recursivamente o directorio e volve crear un directorio baleiro.
- `fileCopy(src, dst)`: crea o directorio pai de destino e copia o ficheiro.
- `sha(input, len = 12, enc = 'base64url')`: calcula un resumo SHA-256 truncado.
- `csvSplit(li = [])`: divide unha lista de parámetros separada por comas e elimina duplicados e entradas baleiras.
- `pkgVerRead(dir, fallback = '0.1.0')`: le o número de versión de `package.json` no directorio especificado.

Importa desde `@webc.site/compile/escape.js` as funcións `attrEsc(val)`, `htmlEsc(val)` e `xmlEsc(val)`, destinadas respectivamente a escapar valores de atributos, texto HTML e texto XML. As tres escapan `&`, `<`, `>` e `"`; as dúas últimas escapan tamén a apóstrofe como `&#39;` e `&apos;`, respectivamente.

Importa desde `@webc.site/compile/type.js` as funcións de comprobación de tipos `isStr(val)`, `isArr(val)`, `isBuf(val)` e `isObj(val)`. Determinan o tipo básico segundo o construtor, sen empregar `typeof` nin realizar comprobacións entre reinos.

### Ferramentas de escaneo e AST

Importa desde `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: devolve unha lista cos nomes dos subdirectorios de `dir`, ordenados por nome e ignorando os elementos que comezan por punto.
- `walkFiles(dir, skip_name = '')`: recorre recursivamente e devolve todas as rutas dos ficheiros de `dir`, permitindo omitir o elemento de nivel superior co nome especificado.
- `compScan(ui_root)`: escanea os directorios de compoñentes que conteñan `_.js` ou `_.styl` e devolve unha lista de obxectos `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: combina os códigos de idioma dos compoñentes e dos directorios adicionais e devolve unha lista ordenada e sen duplicados. Pódese reutilizar un resultado previo de `compScan` pasándoo en `comp_li`.

Importar desde `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: analisa ESM mediante oxc e devolve a AST do programa; en caso de erro de sintaxe, lanza `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: recorre a AST mediante o `Visitor` de oxc; `handlers` utilízase co tipo de nodo como clave.

### compileNt

Importar `compileNt` e `checkNt` desde `@webc.site/compile/nt.js`. A lista de directorios pódese como primeiro argumento. Cada chamada le a configuración de forma independente, polo que se poden realizar compilacións concurrentes.

`await compileNt(dir_li, options)` escanea os termos `i18n/<idioma>/_.nt` dos directorios especificados e compílase en paquetes de idioma mediante [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` é opcional. `cwd` toma por defecto o directorio de traballo actual, `from_lang` por defecto é `zh`, `mode` por defecto é `prod` e `suffix` por defecto é `.js`.
- `accept(dir)` decide se debe escanear un directorio antes de entrar nel. Ao pasar `dict_map`, pódense conservar os dicionarios xa analizados por directorio para reutilizalos na mesma compilación. O sitio nomea os recursos segundo os bytes finais; ao establecer `suffix: null`, omítese o cálculo do hash dos nomes intermedios dos ficheiros.
- Por defecto, omítense as demostracións. Para incluíilas, usar `include_demo: true`; para compilar só demostracións, usar `demo_only: true`. Ao compilar só demostracións, permítese que non haxa dicionario de demostración: devólvese unha lista baleira de compoñentes e outra baleira de recursos. Nos demais modos, se non se atopa o dicionario orixe, prodúcese un erro.
- O resultado son módulos ESM, co escapado de HTML incorporado segundo sexa necesario. Cada entrada de `manifest` inclúe o identificador do compoñente `id`, o mapeo das claves aos seus índices `keys` e a lista de idiomas `lang_li`. O dicionario conserva todas as claves das linguas orixe, ordenadas segundo a orde dos ficheiros orixinais.
- `dev` xera, por compoñente, un obxecto coas claves, o que permite inserir e reordenar termos durante a actualización en quente. `comp` xera, para compoñentes independentes e demostracións en liña, un array no que se accede mediante índices. Nas dúas casos, a ruta do ficheiro é `<comp_key>/<lang>.js`.
- `prod` agrupa por idioma o array de compoñentes principais e emprega os 12 primeiros caracteres base64url de SHA-256 como nome de ficheiro; as entradas ausentes recheanse automaticamente co idioma orixinal e rexístranse en `diag_li`
- Devolve `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` comprueba os compoñentes e o dicionario de demostración. Se se omite o directorio de traballo, úsase o actual. Se se omite o idioma orixinal, compróbanse todos os idiomas; se se especifica un, só se comprueba ese.

- Impón que cada directorio de idioma conteña como máximo un único ficheiro `_.nt`, que os nomes das claves cumpran as normas dos identificadores e que os valores se limiten a cadeas ou arrays de cadeas; ademais, comprueba a validez dos espazos de variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneo e comprobación de dependencias

Importar de `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` devolve o camiño relativo, o nome completo do módulo, se hai exportacións e se hai unha exportación por defecto; identifica as importacións estáticas, as reexportacións e as importacións dinámicas que empregan cadeas ou modelos sen interpolación.
- `importScan(code, file_path = 'input.js')`：analiza `import` estáticos e `import()` dinámicos escritos como literais, e retorna `{ rel_li, pkg_li }`; elimina automaticamente duplicados e filtra os protocolos integrados `node:` e `bun:`

Importar `depGraph` e `depWalk` desde `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` enumera os directorios raíz dos compoñentes locais e externos. `alias_root` é o directorio ao que apunta `@webc.site/ui/`. As ligazóns simbólicas conservan as rutas lóxicas dentro do proxecto.
- `scan(file)` analiza cada ficheiro unha soa vez en cada compilación, conserva a información de referencias e exportacións e libera a árbore sintáctica. `expand(spec, follow)` pode engadir ficheiros correspondentes a módulos virtuais e alias de frameworks.
- `dependencies(dir, demo = false, entry_li = [])` escanea o directorio e as entradas adicionais e devolve un mapeamento dos directorios dos compoñentes ás rutas intermedias. Por defecto, omite os directorios de demostración; os ficheiros de demostración importados explicitamente continúan participando na comprobación.
- `depWalk` chama a `check(dir, chain)` cada vez que chega a un directorio novo. Os resultados ordénanse coas dependencias anteriores primeiro. O escaneo abrangue importacións estáticas, reexportacións, importacións dinámicas, enderezos de recursos, estilos e inclusións de plantillas. As importacións dinámicas que non sexan literais deben marcarse explicitamente como cargas en tempo de execución.

### Ferramentas de recursos SVG

- `@webc.site/compile/svgDataUrl.js` exporta por defecto `svgDataUrl(source)`: comprime os espazos en branco e as comillas dos SVG sinxelos e devolve unha dirección `data:image/svg+xml,` que se pode escribir directamente en CSS. Se contén texto, CDATA ou comillas mixtas, consérvase a estrutura orixinal.
- `@webc.site/compile/svgShare.js` exporta por defecto `svgShare(css_map, share)`：`css_map` é un mapeo das chaves de recursos ao texto CSS, e `share(hash, definition, owner_set)` recibe o hash da definición SVG compartida, a definición da variable `--w_<hash>` e o conxunto de chaves de recursos ás que pertence. Cando un único recurso se reutiliza, a definición permanece na súa propia folla de estilos; as definicións compartidas por varios recursos déixanse ao tratamento da función de retroceso, que modifica `css_map` no propio lugar.

### Códigos de erro e constantes

Importado desde `@webc.site/compile/const.js`:

- Códigos de erro numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
