# @webc.site/rsbuild

Plugin de compilación, comprobador de estilos e xerador de inicialización común de [Rsbuild](https://rsbuild.dev/) orientado a webc.

Encárgase de montar a compilación de Stylus e a comprobación de restricións de estilos entre compoñentes, reescribir as macros `$i18n` segundo os límites de compoñente/demostración, ofrecer paquetes de idioma baixo demanda durante o desenvolvemento e unha interface de actualización en quente por SSE, e xerar o mapeo de rutas de tempo de execución e o código de inicialización.

## Uso

A demostración provén de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Xerar unha configuración cos plugins de compilación de WebC Stylus e `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida as regras de estilo dos compoñentes (prohíbe @import entre compoñentes en _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts = {})` xera un obxecto de configuración completo de Rsbuild:

- `cwd`: directorio raíz do proxecto, por defecto `process.cwd()`.
- `entry`: obxecto de entrada de Rsbuild, por exemplo `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: directorio de saída, relativo a `cwd`, por defecto `'dist'`.
- `html_template`: ruta do modelo de páxina; só ten efecto se o complemento HTML non está desactivado.
- `asset_prefix`: prefixo das rutas dos recursos; se se omite, utilízase o valor predeterminado de Rsbuild.
- `clean_dist`: indica se se limpa o directorio de saída antes da compilación; por defecto está activado no modo de produción.
- `flat_hash`: cando se establece en `true`, os recursos distribúense no directorio raíz de saída mediante un hash de contido de 12 caracteres e o sufixo especificado por `flat_ext_li`. Este modo utilízase na vista previa de demostración e na compilación do sitio.
- `single_bundle`: cando se establece en `true`, desactiva os bloques de código asíncronos e os estilos en liña, e converte as imaxes e outros recursos en Data URL para xerar un único paquete autónomo.
- `imports`: mapeo de dependencias externas; as claves son nomes de módulos ou prefixos rematados en `/`. As importacións coincidentes consérvanse como importacións externas ESM nativas.
- `flat_ext_li`: lista de sufixos `[js, css, font, svg, png]` no modo `flat_hash`; por defecto `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: idioma de orixe, por defecto `zh`.
- `is_prod`: indica se se activa o modo de produción; por defecto `false`. Ao activalo, establécese `mode: 'production'` e pásase aos complementos.
- `manifest` e `demo_manifest`: listas de paquetes de idioma no modo de produción, utilizadas para xerar `i18nReg` e `i18nDemo`.
- `define`: táboa de substitución de constantes durante a compilación.
- `disable_html`: cando se establece en `true`, desactiva o complemento HTML.
- `emit_manifest`: cando se establece en `true`, xera o ficheiro de manifiesto de Rsbuild.
- `onI18n`: función de chamada ao actualizar o dicionario `onI18n(comp_key)`; se se omite, actualízase mediante difusión SSE.
- `extra_plugins`: lista de complementos de Rsbuild que se engaden despois dos complementos de WebC.
- `extra_alias`: alias de rutas que se engaden despois dos alias de tempo de execución e poden substituír os mapeos integrados.

A configuración utiliza de forma fixa o entorno `web`; durante a escucha, omítense os directorios `.git`, `node_modules` e `i18n` de calquera nivel.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` expórtase desde a entrada predeterminada. Todos os campos poden omitirse: `cwd` ten por defecto `process.cwd()`, `from_lang` ten por defecto `zh`, `is_prod` ten por defecto `false` e os manifiestos teñen por defecto un obxecto baleiro.

O prefixo das solicitudes de desenvolvemento `DEV_I18N_PREFIX` e a ruta do fluxo de eventos `I18N_WATCH_PATH` expórtanse desde `@webc.site/rsbuild/const.js` e son, respectivamente, `/_i18n/` e `/_i18n_watch`. O comportamento do complemento inclúe:

- antes de converter `.styl`, execútase `stylCheck` e despois compílase mediante `@1-/stylus`.
- compila os modelos `.pug` en módulos de actualización do DOM para o navegador.
- mediante `i18nFile` de `@webc.site/compile`, convértese o módulo que importe a macro `$i18n`, localízase o ficheiro `i18n/<from_lang>/_.nt` máis próximo ascendendo pola estrutura e trúncase automaticamente no límite do directorio `demo/` para evitar que os ficheiros de demostración utilicen por erro termos do propio compoñente.
- no modo de produción, os termos do paquete principal compílanse a partir de `manifest` para xerar `i18nReg`, mentres que os do paquete de demostración compílanse a partir de `demo_manifest` para xerar `i18nDemo`.
- o servidor de desenvolvemento ofrece a interface de compilación sob demanda `/_i18n/<comp_key>/<lang>.js` e a difusión SSE en `/_i18n_watch`. Ao detectar cambios en ficheiros `.nt`, chama a `onI18n(comp_key)`; se se omite, emite unha mensaxe aos clientes SSE.

### boot e runtimeMapBuild

Importar desde `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analiza as rutas reais de `@webc.site/rsbuild/css.js` e `@webc.site/pugc/rt.js` e devolve `{ alias, dl_map }`. `alias` utilízase para que Rsbuild resolva as importacións de tempo de execución, mentres que `dl_map` mapea os nomes dos módulos a `[nome do ficheiro descargado, ruta absoluta]`.
- `i18nBootCode(opts)`: xera unha cadea de código de inicialización do idioma. `opts` admite os seguintes campos:
  - `ui_root`: directorio dos compoñentes, utilizado para localizar `ui/$i18n/_.js`.
  - `lang_li`: lista de idiomas dispoñibles.
  - `from_lang`: idioma de orixe; por defecto, unha cadea baleira.
  - `lang_expr`: cadea de expresión que se pasa como idioma inicial; se se omite, o tempo de execución determínao automaticamente.
  - `lang_hash_li`: lista de hashes dos paquetes de idioma de todo o sitio; se se pasa, xera `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefixo dos paquetes de idioma; por defecto `'/'`.
  - `dev_watch`: cando se establece en `true`, importa `devWatch` desde `$i18n/dev.js` e conéctao ao fluxo de eventos de actualización en quente.

### stylCheck e stylCompile

Importa desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comproba se todos os ficheiros rematados en `/_.styl` conteñen regras `@import`. Se detecta referencias entre compoñentes, lanza un erro estruturado `[10, message]` e indica que se debe importar desde o ficheiro `_.js`.
- `stylCompile(code, file_path)`: executa primeiro `stylCheck` e despois compila mediante `@1-/stylus` para xerar unha cadea CSS que conserva a anidación nativa. Este punto de entrada utilízase tanto na vista previa de desenvolvemento como na compilación do sitio e na distribución de compoñentes.

### Inxección de estilos e fluxo de eventos

- `css(txt, root = globalThis.document)`: importado de `@webc.site/rsbuild/css.js`. Inxecta o texto de estilos no documento especificado ou nun Shadow Root, elimina duplicados segundo o contenedor e devolve o `CSSStyleSheet` inxectado, o elemento `<style>`, ou `null` se é duplicado ou inválido.
- `cssLoad(url, doc = globalThis.document)`: inxecta no documento unha ligazón á folla de estilos que apunta a `url`, elimina duplicados segundo a dirección e devolve o elemento `<link>` ou `null`.
- `sseHub()`: importado de `@webc.site/rsbuild/sse.js`, devolve `{ serve, broadcast, close }`. `serve(req, res)` fai cargo da resposta SSE, `broadcast(data = 'reload')` emite unha mensaxe a todos os clientes e `close()` finaliza e limpa todos os clientes.
