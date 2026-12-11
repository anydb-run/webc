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

`rsbuildConf(opts)` gera um objeto de configuração completo do Rsbuild:

- Opções gerais: `cwd`, `entry`, `out_dir` (padrão `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opções de saída e página: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, o caminho de fluxo de eventos `I18N_WATCH_PATH` (`'/_i18n_watch'`) e as funções auxiliares `compDirFind` e `devLangLoad` são exportados a partir da entrada padrão:

- Executa `stylCheck` antes da conversão de `.styl`
- Ao converter módulos `.js` que contenham `$i18n`, localiza-se o arquivo `i18n/<from_lang>/_.nt` mais próximo na direção ascendente (com truncamento automático no limite do diretório `demo/`, para evitar que arquivos de demonstração utilizem incorretamente os termos do próprio componente)
- No modo de produção, os termos do pacote principal são compilados via `manifest` em `i18nReg`, e os do pacote de demonstração via `demo_manifest` em `i18nComp`; o servidor de desenvolvimento inclui uma interface de compilação sob demanda em `/_i18n/<comp_key>/<lang>.js` e notificações SSE para monitorar arquivos `.nt`

### boot e runtimeMapBuild

Importado de `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: resolve os caminhos reais de `@webc.site/i18n` e do injetor de CSS integrado, retornando de forma síncrona o `alias` do Rsbuild e o `dl_map` para builds de `dl`
- `i18nBootCode(opts)`: gera o código de inicialização compartilhado para `langConf` e o monitoramento de desenvolvimento em `/_i18n_watch`

### stylCheck e stylCompile

Importe de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica se todos os arquivos que terminam em `/_.styl` contêm regras `@import`. Ao encontrar referências entre componentes, lança um erro estruturado e sugere a importação em `_.js`
- `stylCompile(code, file_path, compress = false)`: primeiro executa `stylCheck` e, em seguida, compila para uma string CSS pura usando [Stylus](https://stylus-lang.com/)
