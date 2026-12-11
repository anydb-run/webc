# @webc.site/compile

Biblioteca de ferramentas de compilação em tempo de front-end baseada em [oxc-parser](https://www.npmjs.com/package/oxc-parser) e [magic-string](https://www.npmjs.com/package/magic-string).

Realiza três tarefas centrais de compilação: reescreve as chamadas `$i18n` dentro dos componentes, valida e empacota as entradas de tradução `.nt` em pacotes de idioma compactos, e escaneia as dependências de pacotes relativos e de terceiros no código-fonte.

## Uso

Demonstração a partir de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Converte as funções de callback `$i18n` em acessos por índice de array no modo de produção e gera um source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrai os caminhos de módulos relativos e os nomes de pacotes npm de terceiros do código-fonte
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valida e constrói o pacote de idioma Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Olá, $[name]\n'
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

Exportado pela entrada padrão de `@webc.site/compile`, com a assinatura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Substitui as importações e chamadas de `$i18n` provenientes de `@webc.site/i18n` por `i18nReg` (modo de produção) ou `i18nDev` (modo de desenvolvimento)
- Valida que o callback deve ser uma função de seta e que todos os parâmetros formais sejam identificadores puros, reescrevendo com segurança as referências a parâmetros não sombreados na cadeia de escopo (suporta expansão de propriedades abreviadas de objeto, como `{ hello }` -> `{ hello: _l[0] }`)
- Retorna `{ code, map, changed }`; na ausência de `$i18n`, retorna inalterado com `changed: false`

### Transformação e empacotamento de componentes independentes

Também exportado pela entrada padrão de `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: reescreve `$i18n(...)` para uma chamada de runtime ESM independente `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: reescreve as importações relativas `cssLoad` e `../` do produto da primeira etapa para a estrutura do diretório raiz de publicação, injeta CSS compactado e referências deduplicadas a `./svg/<hash>.js`, e redireciona `./i18n/<comp>/`

### Leitura de ferramentas e versões

Importadas de `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converte uniformemente para caminho com barra inclinada POSIX
- `realDir(path_str)`: normaliza e resolve o caminho real do diretório após seguir links simbólicos
- `isDir(path_str)`: verifica se o caminho existe e é um diretório
- `sha(input, len = 12, enc = 'base64url')`: calcula o resumo SHA-256 truncado
- `csvSplit(li)`: divide a lista de parâmetros separada por vírgulas, removendo duplicatas e valores vazios
- `pkgVerRead(dir, fallback = '0.1.0')`: lê a versão do `package.json` no diretório alvo

### compileNt

Importadas de `@webc.site/compile/nt.js`, escaneiam as entradas `i18n/<idioma>/_.nt` no diretório especificado e as compilam em pacotes de idioma usando [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Aceita a configuração `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Exporta por padrão um array ESM e um módulo de função de seta, com escape HTML minimalista integrado sob demanda; cada entrada do `manifest` também registra `lang_li`
- No modo de desenvolvimento ou `demo_only`, gera pacotes de componentes/demonstrações independentes em `<comp_key>/<lang>.js`; no modo de produção, agrupa os componentes principais por idioma e usa os 12 primeiros caracteres do SHA-256 em base64url como nome de arquivo. Entradas ausentes são preenchidas automaticamente com fallback do idioma de origem e registradas em `diag_li`
- Retorna `{ manifest, asset_li, diag_li }`

### checkNt

Importadas de `@webc.site/compile/nt.js`, realizam pré-verificação da estrutura estática e da sintaxe:

- Aceitam a configuração `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Exigem que cada diretório de idioma contenha no máximo um arquivo `_.nt`, que os nomes das chaves sigam as normas de identificadores e que os valores sejam limitados a strings ou arrays de strings, além de validar a conformidade dos slots de variáveis do [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Análise e verificação de dependências

Importa de `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analisa `import` estáticos e `import()` dinâmicos literais, retornando `{ rel_li, pkg_li }`. Remove duplicatas automaticamente e filtra os protocolos integrados `node:` e `bun:`
- `bareImportFind(out_dir, skip_name = '')`: percorre recursivamente os arquivos `.js` de saída da construção e retorna o primeiro `[rel, pkg_li]` que ainda contenha importação de pacote npm sem caminho (retorna `null` quando todas forem eliminadas)

### Códigos de erro e constantes

Importadas de `@webc.site/compile/const.js`:

- Códigos de erro numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
