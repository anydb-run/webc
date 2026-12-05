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
  "import { $txt } from '@webc.site/web'\n" +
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

// Valida e constrói separadamente os pacotes de idioma Web ESM e Lynx JSON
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
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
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

### Ferramentas de caminho de arquivo

Importadas de `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converte uniformemente para caminho com barra inclinada POSIX
- `realDir(path_str)`: normaliza e resolve o caminho real do diretório após seguir links simbólicos
- `isDir(path_str)`: verifica se o caminho existe e é um diretório

### compileNt

Importadas de `@webc.site/compile/nt.js`, escaneiam as entradas `i18n/<idioma>/_.nt` no diretório especificado e as compilam em pacotes de idioma usando [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Aceitam a configuração `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Suportam `target: 'web'` (gera módulos de array ESM com exportação padrão e funções de seta, com escape HTML minimalista embutido sob demanda) e `target: 'lynx'` (gera arrays de fragmentos JSON compactos)
- Em modo de desenvolvimento, gera pacotes individuais por componente em `<comp_key>/<lang>.js`; em modo de produção, agrega todos os componentes por idioma e usa os 12 primeiros caracteres do hash SHA-256 em base64url como nome de arquivo. Entradas ausentes são preenchidas automaticamente com o idioma de origem e registradas em `diag_li`
- Retorna `{ manifest, asset_li, diag_li }`

### checkNt

Importadas de `@webc.site/compile/nt.js`, realizam pré-verificação da estrutura estática e da sintaxe:

- Aceitam a configuração `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Exigem que cada diretório de idioma contenha no máximo um arquivo `_.nt`, que os nomes das chaves sigam as normas de identificadores e que os valores sejam limitados a strings ou arrays de strings, além de validar a conformidade dos slots de variáveis do [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importadas de `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` analisa `import` estáticos e `import()` dinâmicos literais:

- Retorna `{ rel_li, pkg_li }`, com deduplicação automática e filtragem dos protocolos integrados `node:` e `bun:`, para uso na análise recursiva de dependências de componentes e coleta de nomes de pacotes pelo `webc add`

### Códigos de erro e constantes

Importadas de `@webc.site/compile/const.js`:

- Códigos de erro numéricos: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constantes de modo e alvo: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
