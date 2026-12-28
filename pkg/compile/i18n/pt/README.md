# @webc.site/compile

Use OXC para analisar JS, eslint-scope para identificar vínculos de importação e MagicString para reescrever o código-fonte e gerar mapeamentos de origem.

Realiza três tarefas centrais de compilação: reescreve as chamadas `$i18n` dentro dos componentes, valida e empacota as entradas de tradução `.nt` em pacotes de idioma compactos, e escaneia as dependências de pacotes relativos e de terceiros no código-fonte.

## Uso

Demonstração a partir de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Olá,'],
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

Importado de `@webc.site/compile`. O compilador reconhece `$i18n` importado relativamente de `$i18n/_.js` e suporta aliases de importação. Parâmetros ou variáveis locais com o mesmo nome em funções aninhadas permanecem inalterados. Macros só podem ser chamadas diretamente e recebem uma função de seta. Atribuir a macro a outra variável, passar múltiplos argumentos reais ou usar desestruturação de parâmetros formais acionará `ERR_MACRO_ARG`. Os nomes dos parâmetros devem estar presentes no dicionário de origem.

- Em `i18nFile(code, file_path, root, from_lang, options)`, `code` é o código-fonte do módulo, `file_path` é o caminho absoluto do módulo, `root` é o diretório raiz do componente e `from_lang` é o idioma de origem. `options` contém `mode`, `manifest` e `demo_manifest`; `mode` pode ser `dev`, `prod` ou `comp`, sendo os dois últimos os manifests gerados por `compileNt`. Quando nenhuma macro é importada, retorna `undefined` e o chamador mantém o texto original. Ao encontrar uma macro, retorna `{ code, map }`. No modo de componente independente `comp`, nenhum source map é gerado e `map` é `null`.
- O compilador busca o dicionário de origem a partir do módulo atual em direção superior, até `demo/` ou o diretório raiz do projeto. O ponto de entrada do componente e módulos auxiliares em subdiretórios seguem a mesma regra.
- No modo de desenvolvimento `dev`, o dicionário de origem é usado diretamente para validar os nomes de chaves; a desestruturação é feita por nome de chave e `i18nDev` é importado automaticamente de `$i18n/dev.js`. A atualização a quente permite ajustar a ordem dos itens. `devLangCode` compila apenas o componente e o idioma solicitados.
- No modo de produção, o callback é desestruturado pelos índices numéricos do dicionário de origem. Se `copy` tiver índice 0 e `failed` tiver índice 2, o callback `(failed, copy) => …` é compilado como `({2:failed,0:copy}) => …`.
- O modo de produção `prod` gera `i18nReg` com base em `manifest` e `i18nDemo` com base em `demo_manifest` para a demonstração online. O modo de componente independente `comp` usa `i18nComp(import.meta.url, …)` para localizar o pacote de idioma do próprio componente.

Função auxiliar de compilação de idiomas importada de `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: lê o dicionário de origem do componente e os itens do idioma especificado, retornando o código do módulo do pacote de idioma para o modo de desenvolvimento. Quando o idioma de destino está ausente, usa o idioma de origem como fallback.
- `compRead(dir, from_lang)`: lê todos os idiomas do componente e retorna `{ keys, lang_li, fb_li, lang_map }`; se não houver dicionário de origem, retorna `undefined`. `keys` é o mapeamento de nomes de chaves para índices numéricos, e `lang_map` é o mapeamento de idiomas para objetos de dicionário.

### Publicação de componente independente

`webc dl` lê diretamente os dicionários próprios de cada componente e reutiliza `compAssets` para gerar pacotes de idioma, evitando varredura recursiva e a inclusão de termos de subdiretórios.

Importe `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` de `@webc.site/compile/pub.js`. `code` é o código-fonte do módulo a publicar, `comp` é o nome do componente — quando omitido, é tratado como bloco compartilhado —, `min_css` é o texto de estilo a ser incorporado na chamada de `cssLoad`, e `svg_hash_li` é a lista de hashes de SVGs compartilhados a serem importados no cabeçalho do módulo. A função retorna a string de código-fonte reescrita, convertendo os caminhos relativos da versão de download para caminhos de CDN, injetando CSS e SVGs compartilhados, e direcionando as chamadas de `i18nComp` importadas para `./i18n/<comp>/`.

A configuração global padrão do componente fica em `default.js`, no mesmo diretório. `webc dl` mantém o código-fonte editável e coleta suas dependências; `webc pub` publica a entrada como `nome_do_componente.default.js` e reescreve simultaneamente as importações relativas para `./_.js` e outros componentes.

### Utilitários de arquivos e tipos

Importadas de `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converte uniformemente para caminho com barras POSIX; string vazia retorna `'.'`.
- `realDir(path_str)`: normaliza e resolve o caminho real do diretório após seguir links simbólicos; se o caminho não existir, retorna o caminho absoluto resolvido.
- `isDir(path_str)`: verifica se o caminho existe e é um diretório.
- `isPathIn(parent, child)`: verifica se `child` está dentro de `parent` ou é igual a `parent`.
- `dirClean(dir)`: remove o diretório recursivamente e o recria vazio.
- `fileCopy(src, dst)`: cria o diretório pai do destino e copia o arquivo.
- `sha(input, len = 12, enc = 'base64url')`: calcula um resumo SHA-256 truncado.
- `csvSplit(li = [])`: divide uma lista de parâmetros separada por vírgulas, removendo duplicatas e valores vazios.
- `pkgVerRead(dir, fallback = '0.1.0')`: lê o número da versão do `package.json` no diretório especificado.

Importe `attrEsc(val)`, `htmlEsc(val)` e `xmlEsc(val)` de `@webc.site/compile/escape.js`, usados respectivamente para escape de valores de atributos, textos HTML e textos XML. As três funções escapam `&`, `<`, `>` e `"`; as duas últimas também escapam a aspa simples como `&#39;` e `&apos;`, respectivamente.

Importe as funções de verificação de tipo `isStr(val)`, `isArr(val)`, `isBuf(val)` e `isObj(val)` de `@webc.site/compile/type.js`. Elas determinam tipos básicos pelo construtor, sem usar `typeof` nem verificações entre realms.

### Utilitários de varredura e AST

Importe de `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Retorna uma lista com os nomes dos subdiretórios dentro de `dir`, ordenados por nome e ignorando itens que começam com ponto.
- `walkFiles(dir, skip_name = '')`: Retorna recursivamente todos os caminhos de arquivos dentro de `dir`, podendo pular o item de nível superior com o nome especificado.
- `compScan(ui_root)`: Escaneia os diretórios de componentes que contêm `_.js` ou `_.styl` e retorna uma lista com `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Combina os códigos de idioma dos componentes e dos diretórios extras e retorna a lista ordenada e sem duplicatas. É possível passar resultados existentes de `compScan` em `comp_li` para reutilização.

Importar de `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Usa o oxc para analisar ESM e retorna a AST do programa. Em caso de erro de sintaxe, lança `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Percorre a AST usando o `Visitor` do oxc, com `handlers` mapeados pelos tipos de nó.

### compileNt

Importar `compileNt` e `checkNt` de `@webc.site/compile/nt.js`. A lista de diretórios é passada como primeiro argumento. Cada chamada lê a configuração de forma independente, permitindo compilação concorrente.

`await compileNt(dir_li, options)`: Escaneia os termos `i18n/<idioma>/_.nt` nos diretórios especificados e os compila em pacotes de idioma usando [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` pode ser omitido. `cwd` assume por padrão o diretório de trabalho atual, `from_lang` assume `zh`, `mode` assume `prod` e `suffix` assume `.js`.
- `accept(dir)` decide se deve escanear antes de entrar no diretório. Ao passar `dict_map`, é possível manter dicionários já analisados por diretório, para reuso na mesma compilação. O site nomeia os recursos pelos bytes finais; defina `suffix: null` para pular o cálculo de hash dos nomes de arquivos intermediários.
- As demonstrações são puladas por padrão. Use `include_demo: true` para incluí-las ou `demo_only: true` para compilar apenas as demonstrações. No modo de compilação exclusiva de demonstrações, é permitido não haver dicionário de demonstração; nesse caso, são retornadas uma lista vazia e um conjunto vazio de recursos. Nos demais modos, a ausência do dicionário de origem gera um erro.
- Gera módulos ESM com escape de HTML embutido conforme necessário. Cada entrada do `manifest` contém o identificador do componente `id`, o mapeamento de nomes de chaves para índices `keys` e a lista de idiomas `lang_li`. O dicionário mantém todas as chaves das línguas de origem, na ordem dos arquivos de origem.
- `dev` gera, por componente, um objeto com nomes de chaves, permitindo inserir e reordenar termos durante a atualização a quente. `comp` gera, para componentes independentes e demonstrações online, um array acessado por índice. Em ambos os casos, o caminho do arquivo é `<comp_key>/<lang>.js`.
- `prod` agrega os componentes principais por idioma e usa os 12 primeiros caracteres do SHA-256 codificado em base64url como nome de arquivo. Termos ausentes são preenchidos automaticamente com a língua de origem e registrados em `diag_li`
- Retorna `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` Verifica os componentes e os dicionários de demonstração. Se o diretório de trabalho for omitido, usa-se o diretório atual. Se o idioma de origem for omitido, verifica-se todos os idiomas; se especificado, verifica apenas o idioma indicado.

- Exigem que cada diretório de idioma contenha no máximo um arquivo `_.nt`, que os nomes das chaves sigam as normas de identificadores e que os valores sejam limitados a strings ou arrays de strings, além de validar a conformidade dos slots de variáveis do [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Análise e verificação de dependências

Importar de `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` retorna o caminho relativo, o nome completo do módulo, a presença de exportações e de exportação padrão, e identifica importações estáticas, reexportações e importações dinâmicas que usam strings ou templates sem interpolação.
- `importScan(code, file_path = 'input.js')`: analisa `import` estáticos e `import()` dinâmicos literais, retornando `{ rel_li, pkg_li }`. Remove duplicatas automaticamente e filtra os protocolos integrados `node:` e `bun:`

Importa `depGraph` e `depWalk` de `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` lista os diretórios raiz dos componentes locais e externos. `alias_root` é o diretório para o qual `@webc.site/ui/` aponta. Links simbólicos preservam o caminho lógico dentro do projeto.
- `scan(file)` analisa cada arquivo apenas uma vez por build, preservando informações de referência e exportação e liberando a árvore de sintaxe. `expand(spec, follow)` pode complementar com os arquivos correspondentes a módulos virtuais e aliases de framework.
- `dependencies(dir, demo = false, entry_li = [])` escaneia o diretório e entradas adicionais, retornando um mapeamento dos diretórios de componentes para caminhos intermediários. Por padrão, ignora o diretório de demonstração; arquivos de demonstração importados explicitamente ainda participam da verificação.
- A cada novo diretório alcançado, `depWalk` chama `check(dir, chain)`. Os resultados são ordenados com as dependências primeiro. A varredura abrange importações estáticas, reexportações, importações dinâmicas, endereços de recursos, estilos e inclusões de templates. Importações dinâmicas não literais devem ser explicitamente marcadas como carregamento em tempo de execução.

### Ferramentas de recursos SVG

- `@webc.site/compile/svgDataUrl.js` exporta por padrão `svgDataUrl(source)`: comprime espaços em branco e aspas em SVGs simples e retorna um endereço `data:image/svg+xml,` que pode ser inserido diretamente em CSS. Se contiver texto, CDATA ou aspas misturadas, a estrutura original é mantida.
- `@webc.site/compile/svgShare.js` exporta por padrão `svgShare(css_map, share)`: `css_map` é o mapeamento de chaves de recurso para texto CSS; `share(hash, definition, owner_set)` recebe o hash da definição SVG compartilhada, a definição da variável `--w_<hash>` e o conjunto de chaves de recurso proprietárias. Quando um único recurso é reutilizado, a definição permanece na própria folha de estilo; definições compartilhadas por vários recursos são tratadas pela função de callback. A função modifica `css_map` no local.

### Códigos de erro e constantes

Importadas de `@webc.site/compile/const.js`:

- Códigos de erro numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
