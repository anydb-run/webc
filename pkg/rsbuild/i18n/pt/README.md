# @webc.site/rsbuild

Plugin de compilação do [Rsbuild](https://rsbuild.dev/), verificador de estilos e gerador de inicialização pública voltados para webc.

Responsável por integrar a compilação do Stylus e a verificação de restrições de estilos entre componentes, reescrever macros `$i18n` com base nos limites de componente/demonstração, fornecer pacotes de idioma sob demanda e interface de atualização a quente via SSE em tempo de desenvolvimento, além de gerar mapeamento de caminhos em tempo de execução e código de inicialização.

## Uso

O exemplo vem de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gera configuração com plugin de compilação do Stylus e $i18n para WebC
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida as regras de estilo dos componentes (proíbe @import entre componentes em arquivos _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts = {})` gera um objeto de configuração completo do Rsbuild:

- `cwd`: diretório raiz do projeto, padrão `process.cwd()`.
- `entry`: objeto de entrada do Rsbuild, por exemplo `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: diretório de saída, relativo a `cwd`, padrão `'dist'`.
- `html_template`: caminho do template da página, válido apenas quando o plugin HTML não estiver desativado.
- `asset_prefix`: prefixo dos endereços de recursos; se omitido, é usado o valor padrão do Rsbuild.
- `clean_dist`: se o diretório de saída deve ser limpo antes da compilação; ativado por padrão no modo de produção.
- `flat_hash`: quando definido como `true`, distribui os recursos no diretório raiz de saída, usando um hash de conteúdo de 12 dígitos e os sufixos especificados por `flat_ext_li`. A pré-visualização de demonstração e a compilação do site utilizam este modo.
- `single_bundle`: quando definido como `true`, desativa blocos de código assíncronos e estilos inline, além de converter imagens e outros recursos em Data URL, gerando um único pacote offline.
- `imports`: mapeamento de dependências externas; a chave é o nome do módulo ou um prefixo com `/` no final, e as importações correspondentes são mantidas como importações externas ESM nativas.
- `flat_ext_li`: lista de sufixos `[js, css, font, svg, png]` no modo `flat_hash`, padrão `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: idioma de origem, padrão `zh`.
- `is_prod`: se o modo de produção está ativado, padrão `false`. Quando ativado, define `mode: 'production'` e o passa aos plugins.
- `manifest` e `demo_manifest`: lista de pacotes de idioma no modo de produção, usada para gerar `i18nReg` e `i18nDemo`.
- `define`: tabela de substituição de constantes em tempo de compilação.
- `disable_html`: quando definido como `true`, desativa o plugin HTML.
- `emit_manifest`: quando definido como `true`, gera
- `onI18n`: callback de atualização do dicionário `onI18n(comp_key)`; se omitido, a atualização é propagada via SSE.
- `extra_plugins`: lista de plugins do Rsbuild adicionada após os plugins do WebC.
- `extra_alias`: aliases de caminho adicionados após os aliases de tempo de execução, capazes de sobrescrever os mapeamentos internos.

A configuração usa fixamente o ambiente `web`; ao monitorar, ignora `.git`, `node_modules` e diretórios `i18n` em qualquer nível.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` é exportado pela entrada padrão; todos os campos podem ser omitidos, `cwd` tem como padrão `process.cwd()`, `from_lang` tem como padrão `zh`, `is_prod` tem como padrão `false` e o manifesto tem como padrão um objeto vazio.

O prefixo de requisições de desenvolvimento `DEV_I18N_PREFIX` e o caminho do fluxo de eventos `I18N_WATCH_PATH` são exportados de `@webc.site/rsbuild/const.js`, sendo `/_i18n/` e `/_i18n_watch`, respectivamente. O comportamento do plugin inclui:

- Antes de converter `.styl`, executa `stylCheck` e depois compila por meio de `@1-/stylus`.
- Compila modelos `.pug` em módulos de atualização de DOM no navegador.
- Por meio de `i18nFile` de `@webc.site/compile`, transforma módulos que importam a macro `$i18n`, localiza para cima o `i18n/<from_lang>/_.nt` mais próximo e interrompe automaticamente no limite do diretório `demo/`, evitando que arquivos de demonstração usem indevidamente as entradas do próprio componente.
- No modo de produção, as entradas do pacote principal passam por `manifest` e são compiladas em `i18nReg`; as do pacote de demonstração passam por `demo_manifest` e são compiladas em `i18nDemo`.
- O servidor de desenvolvimento oferece a interface de compilação sob demanda `/_i18n/<comp_key>/<lang>.js` e o push SSE em `/_i18n_watch`. Após monitorar alterações em arquivos `.nt`, chama `onI18n(comp_key)`; se omitido, transmite para os clientes SSE.

### boot e runtimeMapBuild

Importado de `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: resolve os caminhos reais de `@webc.site/rsbuild/css.js` e `@webc.site/pugc/rt.js` e retorna `{ alias, dl_map }`. `alias` é usado pelo Rsbuild para resolver importações de tempo de execução, e `dl_map` mapeia nomes de módulos para `[nome do arquivo de download, caminho absoluto]`.
- `i18nBootCode(opts)`: gera uma string de código de inicialização de idioma. `opts` suporta os seguintes campos:
  - `ui_root`: diretório do componente, usado para localizar `ui/$i18n/_.js`.
  - `lang_li`: lista de idiomas disponíveis.
  - `from_lang`: idioma de origem; padrão é string vazia.
  - `lang_expr`: string de expressão passada como idioma inicial; se omitida, é detectada em tempo de execução.
  - `lang_hash_li`: lista de hashes dos pacotes de idioma de todo o site; quando fornecida, gera `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefixo dos pacotes de idioma; padrão `'/'`.
  - `dev_watch`: quando definido como `true`, importa `devWatch` de `$i18n/dev.js` e conecta ao fluxo de eventos de atualização a quente.

### stylCheck e stylCompile

Importe de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica se todos os arquivos terminados em `/_.styl` contêm regras `@import`; ao encontrar referências entre componentes, lança um erro estruturado `[10, message]` e orienta a importar em `_.js`.
- `stylCompile(code, file_path)`: executa primeiro `stylCheck` e depois compila por meio de `@1-/stylus` em uma string CSS que preserva o aninhamento nativo. A pré-visualização de desenvolvimento, a compilação do site e a distribuição de componentes compartilham essa entrada.

### Injeção de estilos e fluxo de eventos

- `css(txt, root = globalThis.document)`: importado de `@webc.site/rsbuild/css.js`. Injeta o texto de estilo no documento especificado ou no Shadow Root, deduplica por contêiner e retorna o `CSSStyleSheet` ou o elemento `<style>` injetado; retorna `null` em caso de duplicata ou invalidação.
- `cssLoad(url, doc = globalThis.document)`: injeta no documento um link de folha de estilos apontando para `url`, deduplica por endereço e retorna o elemento `<link>` ou `null`.
- `sseHub()`: importado de `@webc.site/rsbuild/sse.js`, retorna `{ serve, broadcast, close }`. `serve(req, res)` assume a resposta SSE, `broadcast(data = 'reload')` transmite uma mensagem e `close()` encerra e limpa todos os clientes.
