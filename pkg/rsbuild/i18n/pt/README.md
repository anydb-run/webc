# @webc.site/rsbuild

Conjunto de plugins e middleware de servidor de desenvolvimento do [Rsbuild](https://rsbuild.dev/) que unificam a construção para Web e [Lynx](https://lynxjs.org/).

Responsável por montar a compilação de Stylus e a verificação de restrições de estilo entre componentes, reescrever em tempo real as macros `$i18n`, fornecer interfaces de requisição de pacotes de idioma em fase de desenvolvimento e recarregamento a quente de alterações de arquivos, além da interface de índice de recursos do site de demonstração de componentes.

## Uso

O exemplo vem de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gera a configuração do Rsbuild para Web com middleware de desenvolvimento do site de demonstração
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Gera a configuração do Rsbuild para Lynx com canal de recarregamento SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valida as regras de estilo dos componentes (proíbe @import entre componentes em arquivos _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfaces

### rsbuildConf

`await rsbuildConf(opts)` gera um objeto de configuração completo do Rsbuild:

- Opções gerais: `cwd`, `target` (`'web'` ou `'lynx'`), `entry`, `out_dir` (padrão `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opções exclusivas para Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Ao selecionar `target: 'lynx'`, carrega [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), redirecionando automaticamente `@webc.site/web`, `clip.js` e `scroll.js` para as implementações correspondentes em [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) e configurando a estratégia de divisão de pacotes `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` e o caminho de fluxo de eventos persistente `I18N_WATCH_PATH`（`'/_i18n_watch'`）são exportados a partir do ponto de entrada padrão:

- Executa `stylCheck` antes da conversão de `.styl`
- Ao converter módulos `.js` que contêm `$i18n`, localiza para cima o arquivo `i18n/<from_lang>/_.nt` do componente e chama `i18nTransform`
- O servidor de desenvolvimento inclui a interface de compilação sob demanda `/_i18n/<comp_key>/<lang>.js` e o envio SSE de monitoramento de arquivos `.nt`

### stylCheck e stylCompile

Importe de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica se todos os arquivos que terminam em `/_.styl` contêm regras `@import`. Ao encontrar referências entre componentes, lança um erro estruturado e sugere a importação em `_.js`
- `stylCompile(code, file_path, compress = false)`: primeiro executa `stylCheck` e, em seguida, compila para uma string CSS pura usando [Stylus](https://stylus-lang.com/)

### pluginLynxReload e lanIpFind

Importe de `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registra o endpoint SSE `RELOAD_PATH`（`'/_webc_reload'`）. Após cada compilação incremental sem erros do Lynx, envia `data: reload` para o cliente hospedeiro
- `lanIpFind()`: retorna o primeiro endereço IPv4 de rede local não de loopback da máquina, para que dispositivos móveis possam escanear o código QR ou inserir o endereço de depuração

### Ferramentas e plugins do site de demonstração

Importe de `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: no modo de desenvolvimento do site de demonstração, intercepta `/ls/<lang>.json` e `/doc/<Comp>/<lang>.md` para retornar dinamicamente o catálogo de componentes e a documentação
- Exportações auxiliares: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
