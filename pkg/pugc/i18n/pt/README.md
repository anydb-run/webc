# Compilação isomorfa do Pug e atualização incremental do DOM

Compila modelos Pug em funções de renderização HTML para o servidor e módulos de atualização granular do DOM para o navegador. O artefato para o navegador não inclui o parser do Pug, dependendo apenas de um runtime leve.

## Uso

Exemplo extraído de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// O mesmo modelo Pug gera simultaneamente HTML para o servidor e módulo de atualização incremental para o navegador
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

## API

### ssrCompile

Importe `ssrCompile` e `ssrCompileFile` de `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compila o código-fonte Pug e retorna uma função de renderização `(...args) => html`. `filename` resolve `include` relativos, `basedir` define o diretório base para caminhos de inclusão, e `param_li` especifica os nomes dos parâmetros da função de renderização.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` Lê diretamente o arquivo de template para compilá-lo; quando `basedir` estiver vazio, utiliza o diretório onde o template está localizado.
- O parâmetro padrão é `['p', 's', 'c', 'h']`; os dados da página podem ser extraídos no template usando `- const [...] = p`. Textos e atributos dinâmicos são escapados automaticamente; `!=` produz o HTML bruto. Suporta tags, atributos, condições, `each` e `include`.
- A função gerada depende apenas de funções auxiliares de tempo de execução, sem carregar o módulo Pug. Se a análise do template falhar, lança `ERR_PUGC_PARSE`; ao encontrar um tipo de nó temporariamente não suportado, lança `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importe `domCompile` e `domCompileFile` da entrada padrão `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compila para uma string de módulo ESM independente. `filename` e `basedir` são usados para resolver `include`; `rt_spec` especifica o descritor do módulo de tempo de execução; `param_sig` define a assinatura de parâmetros da função exportada por padrão pelo módulo.
- O módulo exporta por padrão `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` é um fragmento de documento que pode ser inserido diretamente na página; `node_li` são os nós estáticos de esqueleto; `patch(...args)` atualiza no local textos, atributos, condições e listas; `unmount()` limpa os nós filhos.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` lê o arquivo de template para compilá-lo; quando `basedir` estiver vazio, utiliza o diretório onde o template está localizado.
- Após a compilação, os nós das listas são reutilizados por chave; não há DOM virtual, e em tempo de execução apenas as funções auxiliares são importadas.

### pugAstParse e pugFileParse

Importe `pugAstParse` e `pugFileParse` de `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analisa a string de código-fonte e expande `include` por meio de `pug-load`, retornando a AST do Pug achatada; em caso de falha na análise, lança `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` lê e analisa o arquivo de template; quando `basedir` estiver vazio, `pug-load` utiliza o diretório onde o template está localizado.

### Auxiliares de atributos e condições

Importe de `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escapa textos e valores de atributos HTML.
- `attrHtml(name, val)`: gera um único trecho de atributo HTML. `null`, `undefined` e `false` retornam uma string vazia; `true` exibe apenas o nome do atributo; outros valores são escapados e inseridos entre aspas duplas.
- `attrParts(attr_li = [], strip_key = false)`: divide uma lista de atributos `{ name, val }` em trechos estáticos e expressões dinâmicas, retornando `[parts, dynamic_class_li]` e mantendo a ordem dos atributos. `strip_key` omite o atributo `key`.

Importe `condChain(node)` de `@webc.site/pugc/analyze.js`: expande nós de condições aninhados do Pug para `[[test, block], ...]`; o último ramo `else` usa uma string vazia como expressão de teste.

### Tempo de execução e constantes

- `@webc.site/pugc/rt.js` fornece `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` e `$rmBlock` para uso nos artefatos de compilação.
- `$tpl(html)` retorna uma função de clonagem de fragmentos; após a chamada, retorna `[frag, node_li]`. `$f(node)` e `$n(node)` leem, respectivamente, o primeiro nó filho e o próximo nó irmão. `$t(node, val)` atualiza o texto, `$a(el, key, val)` atualiza atributos, `$cls(...parts)` mescla nomes de classe, `$c(el, val)` define `className` e `$h(el, html)` define HTML confiável.
- `$if(anchor, branch_li)` retorna `[update, unmount]`, `update(index, arg_li)` alterna e reutiliza o ramo condicional na posição original; cada item de `branch_li` é uma função que retorna uma instância renderizada. `$each(anchor, itemMake, keyFn)` retorna `[update, unmount]`, `update(list, outer_li)` reutiliza os itens da lista pela chave; quando `keyFn(item, index)` é omitido, o índice é usado. `$rmBlock(node_li, un_li)` executa as funções de limpeza em sequência e remove a lista de nós.
- `@webc.site/pugc/const.js` exporta `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` e `VOID_TAG_SET`.
- Os códigos de instrução de compilação `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) e `OP_EACH` (6) são usados para transmitir a representação intermediária entre `analyze.js` e `dom.js`.
