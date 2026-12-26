# @webc.site/cli

Ferramenta de liña de comandos `webc`, responsabel da xeración de andamios de compoñentes, da depuración con actualización en quente, da construción en dous pasos de compoñentes web independentes, da sincronización de compoñentes baseada en Git e en ligazóns simbólicas de ruta relativa, da compilación de traducións multilingüe e da construción de sitios de exposición estática.

Cada subcomando tamén se exporta como módulo por ruta e pódese chamar programaticamente en scripts de Node ou Bun.

## Instalación

Instalar a ferramenta de liña de ordens global (requírese instalar primeiro [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crear e previzualizar un compoñente individual ou o sitio de demostración completo:

```sh
# Xerar compoñente, estilos, entradas e plantilla de demostración baixo ui/Alert
webc new Alert

# Iniciar o servidor de desenvolvemento do sitio de demostración da biblioteca completa
webc dev

# Iniciar o servidor de depuración dun único compoñente
webc dev Copy
```

Construción en dous pasos de compoñentes independentes, ou sincronización de compoñentes por ligazón simbólica desde o repositorio `webc` do directorio pai.

```sh
# Primeira fase: compilar ui/ en compoñentes descargables, legibles, de rutas relativas e sen dependencias npm (dist/dl)
webc dl

# Segunda fase: xerar desde dist/dl produtos minificados con importación en liña por URL, destinados a publicación en CDN/npm (dist/pub)
webc pub

# Clonar ou actualizar ../webc no directorio pai, escanear as referencias do proxecto e crear ligazóns simbólicas de ruta relativa dos compoñentes e as súas dependencias transitivas en ext/webc
webc add

# Crear unha ligazón simbólica explícita dun compoñente especificado, ou saltar git pull e reutilizar o repositorio local
webc add Copy --no-pull
```

Traducir e compilar o sitio de visualización ou o paquete de idioma:

```sh
# Validar a sintaxe .nt e executar a tradución incrementaal mediante @i18n.site/sdk
webc tran

# Compilar unicamente os paquetes de idioma en dist/i18n
webc i18n

# Compilar un sitio de visualización independente (exportando simultaneamente o paquete de compoñentes en liña de /c/ e os paquetes de idioma de demostración con carga preguiza por compoñente); pódese iniciar a vista previa local
webc site --preview
```

## Argumentos de liña de ordens

### `new <name>`

A inicial determina o tipo de andamiaxe. Os directorios xa existentes non se sobrescribirán.

- `webc new motionCurve` usa camelCase con inicial minúscula e xera unha entrada de script pura `_.js` e un `i18n/<from>/README.md` de publicación aprazada.
- `webc new Alert` usa PascalCase e xera a entrada do compoñente, os estilos, a documentación descritiva, as entradas de termos do compoñente e unha demostración independente.

- `<name>`: argumento posicional obrigatorio, nome do compoñente
- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--from`: código do idioma orixe, predeterminado `zh`
- `--cat`: nome da categoría que se escribe en `site/compGroup.js` (en camelCase en minúsculas, por defecto clasifícase en `cat_js`)

### `check`

Fácese unha execución unificada da comprobación das unidades de estilo, do control estático das normas do repositorio, da validación da ligazón simbólica de `ext/webc` (se existe, valídase segundo o directorio pai `../webc/ui`) e de `knip`. Ante excepcións, sae cun estado non nulo.

### `dev [comp]`

Iniciar o servidor de desenvolvemento para a depuración illada dun único compoñente ou para o sitio de visualización.

- `[comp]`: nome de compoñente opcional; se se omite, iníciase o servizo de demostración do sitio completo
- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--site-dir`: directorio de código fonte do sitio de demostración, predeterminado `site`
- `--conf, -c`：ruta do ficheiro de configuración do sitio; por defecto, lée `<site-dir>/site.nt`
- `--from`: código do idioma orixe, predeterminado `zh`
- `--port`: porto de depuración Web, por defecto `3000`
- `--host`: enderezo do anfitrión de escoita, predeterminado `127.0.0.1`

### `dl`

Primeira fase de construción: compilar o directorio de compoñentes nun directorio ESM independente, legible e sen dependencias npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, tempo de execución compartido `_/` e `manifest.json`).

- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--from`: código do idioma orixe, predeterminado `zh`
- `--out`: directorio de saída, predeterminado `dist/dl`
- `--tran`: executar a tradución incrementaal `tran` antes da construción, predeterminado `false`

### `pub`

Segunda fase de construción: ler só o directorio de saída `dl` e xerar un paquete de publicación de dous niveis que inclúe na raíz `<Comp>.js` minificado (CSS en liña, separación con desduplicación `svg/<hash>.js`, directorio de compoñente único `i18n/<Comp>/<lang>.js`) e o subdirectorio `dl/`.

- `--dl`: directorio dos resultados da primeira fase de construción, predeterminado `dist/dl`
- `--out`: directorio de saída do paquete de publicación, predeterminado `dist/pub`
- `--name`: nome do paquete xerado en `package.json`, predeterminado `@webc.site/ui`
- `--ver`: especificar a versión do paquete; se se omite, léese o `package.json` do directorio de traballo actual ou recórrese a `0.1.0`

### `add [comp..]`

Clona automaticamente ou actualiza en avance o repositorio `webc` no directorio pai do proxecto hóspede (por defecto `../webc`), escanea a fonte do proxecto e as vistas embebidas activadas en `site.nt`, e crea ligazóns simbólicas de ruta relativa dos compoñentes necesarios e as súas dependencias transitivas en `ext/webc`. Se o espazo de traballo ten cambios sen enviar ou está sen conexión, mantén unha copia local e segue sincronizando as ligazóns simbólicas.

- `[comp..]`: parámetro posicional opcional; se se omite, escanearanse automaticamente as referencias do proxecto; se se especifica, crearanse ligazóns simbólicas para o compoñente dado e as súas dependencias transitivas
- `--ext, --out`: directorio externo de compoñentes de destino, por defecto `ext/webc`
- `--from`: especificar directamente un directorio `ui` local, saltando `git clone` e `git pull`
- `--repo`: dirección do repositorio Git empregado para clonar `webc`, por defecto `https://atomgit.com/anydb/webc.git`
- `--site-dir`: directorio de configuración e de entrada do sitio para escanear as vistas embebidas activadas, por defecto `site`
- `--pull` / `--no-pull`: se se executa `git pull` cando xa existe o repositorio `webc` no directorio pai, por defecto `true`
- `--list`: listar os compoñentes xa conectados por ligazón simbólica e o seu estado
- `--check`: verificar se hai ligazóns simbólicas pendentes, erróneas ou en conflito; en caso de anomalía, finaliza con código de saída non nulo
- `--prune`: eliminar as ligazóns simbólicas que xa non son referenciadas pola fonte do proxecto nin por dependencias transitivas

Os compoñentes de múltiples linguaxes dependen de `$i18n/_.js` mediante importación relativa. `webc dl` compila a entrada do compoñente, os módulos JS auxiliares referenciados pola entrada e o macro `$i18n` de `default.js`. `webc add` conecta automaticamente ese módulo e as súas dependencias transitivas; para conectalo de forma independente úsase `webc add '$i18n'`, e despois de publicarse no CDN corresponde a `$i18n.js`.

### `site [mode]`

Usa `webc site app`, `webc site page` ou `webc site s3` para seleccionar o modo de construción. Se se omite, constrúese `page`. Dentro do repositorio, pode substituír `webc site` por `bun site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` é apropiado para WebView en dispositivos móbiles. A entrada usa rutas en formato `#/zh/doc/dev`. Os datos da páxina, as demos, as entradas de glosario e as dependencias de código incrustanse nun único JS. O estilo inclúese no paquete e úsanse fontes de sistema. A interface de negocio segue a ser proporcionada pola aplicación.
- `page` despregue todo o `page/` no directorio raíz do sitio. O servidor debe mapear `/zh/doc/dev` a `/zh/doc/dev.html`. As navegacións internas cargan JSON segundo sexa necesario. Consérvanse a páxina 404, o RSS, o mapa do sitio, os iconos e o paquete de compoñentes `/c/`.
- `s3` constrúese só en memoria. O dominio de recursos serve recursos con hash e o corpo de `<hash>.md`, mentres que o sitio principal serve páxinas web, índices e mapas do sitio. O dominio de recursos debe permitir lecturas entre orixes ao sitio principal. A páxina de inicio usa `index.html`, mentres que as demais páxinas usan directamente chaves de obxecto como `zh`, `zh/doc/dev`, etc. As antigas ligazóns `/zh/` redirixen mediante 301 a `/zh`, preservando os parámetros de consulta.

Os dous modos en liña publican [llms.txt](https://llmstxt.org/) e `sitemap.xml` no directorio raíz do sitio. Os modelos seleccionan o idioma desde `/llms.txt` e despois buscan o corpo Markdown correspondente en `/zh/llms.txt`. Os motores de busca só necesitan enviar `/sitemap.xml`, que lista os fragmentos gzip de cada idioma. O enderezo do corpo de `page` ten a forma `/zh/doc/dev.md`, e o enderezo do corpo de `s3` componse de `s3.prefix` e do nome do ficheiro. Asegúrate de que o corpo se poida ler publicamente.

Escribe a configuración de publicación en `site/site.nt`, onde `url` se emprega para xerar enderezos canónicos e ligazóns absolutas no índice.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` especifica o directorio raíz de saída para `page` e `app`. `from` especifica o idioma de orixe empregado para escanear páxinas e realizar traducións.
- `lang.default` é o idioma usado cando o idioma do visitante non coincide, por defecto `en`, e debe ser un idioma admitido polo sitio; `lang.order` especifica a orde prioritaria do menú de idiomas.
- Cando a tradución dunha páxina publicada estea ausente, baleira ou marcada como borrador, a compilación enumera todas as ausencias dunha soa vez e conserva o directorio de publicación anterior.
- `page.prefix` especifica a ruta de recursos, predeterminada en `/a/`. Se se cambia a `/static/`, os recursos tamén se escribirán en `page/static/`.
- En `s3.prefix` indícase o dominio e a ruta de recursos independente. Substitúe o dominio de exemplo antes de publicar. Establecer `s3.extensionless` en `false` conserva as extensións orixinais dos ficheiros.
- `page` pode configurar `cdn_out` para especificar un directorio de saída separado para os recursos. O directorio de saída resólvese en relación co directorio de traballo e limpiase durante a construción; use un directorio dedicado.
- Configurar `tran: true` no nivel superior permite executar unha tradución incremental antes da construción local. O modo S3 só le as traducións existentes.

`publish.js` e `site.nt` atópanse no mesmo directorio e cárganse durante a compilación. O exemplo que segue fai que Page empaquete as dependencias e que S3 cargue unha versión específica de `lang` desde jsDelivr. Se Page tamén usa o mesmo mapa, engade `page: { importmap }` ao obxecto exportado.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- As claves de `importmap` poden coincidir exactamente cun módulo, ou usar un prefijo de paquete rematado en `/` para corresponder a subcaminos. O valor dun mapeo de prefijo tamén debe rematar en `/`. Se se omite o mapeo, úsanse dependencias locais empacadas. App empaca sempre as dependencias.
- En `publish.js`, configura `s3.publish(assets, pages)`. O construtor recolle a lista completa na memoria e agarda a que remate a devolución de chamada de publicación. En ambos os grupos de obxectos, a clave é a ruta e o valor é `[Buffer, tipo MIME]`. Se non se configura ningunha devolución de chamada, só se realiza a construción.
- S3 xera e comprime o HTML segundo o idioma. As páxinas cargan estilos, mapeos de importación e scripts de negocio mediante o ficheiro fixo `/B.js`. As ligazóns multilingües escríbense no mapa do sitio.
- Ao publicar, establecer `Content-Type` segundo o tipo de obxecto. Primeiro, subir os recursos con hash. Na primeira integración, escribir `B.js` antes que as páxinas normais e a páxina de inicio. Nas publicacións posteriores, cambiar `B.js` despois da páxina de inicio. Establecer `Cache-Control: no-store` para `/B.js`, e facer que o CDN e o worker de servizo omitan a caché.
- `webc site s3 --preview` serve directamente desde a memoria as páxinas e os recursos estáticos, omitindo a devolución de chamada de publicación. Agás para a ruta raíz, os enderezos que rematan en barra redirixen mediante 301 ao enderezo sen barra final, conservando os parámetros de consulta.
- O nome dos recursos provén do hash do contido final. O construtor procesa primeiro os ficheiros referenciados, despois reescribe as referencias e calcula o hash dos ficheiros de nivel superior. Se os bloques forman un ciclo, a construción falla e lista a cadea de referencias.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ou `-c` especifica o ficheiro de configuración do sitio; por defecto léese `site/site.nt`.
- `--preview` inicia un servizo de previsualización despois da construción; a dirección de escoita determínase mediante `preview.host` e `preview.port`.

### `i18n`

Examinar todos os termos dos compoñentes no directorio e compilar para xerar paquetes de idioma agregados por módulo de compoñente en modo de desenvolvemento ou por contido con hash en modo de produción.

- `--dir`: array de directorios a examinar, predeterminado `['ui']`
- `--from`: código do idioma orixe de refugio, predeterminado `zh`
- `--mode`: modo de compilación, admite `prod` e `dev`, predeterminado `prod`
- `--suffix`: sufixo do nome de ficheiro do paquete de produción; ao establecerse como cadea baleira, emítese un nome de hash sen sufixo, predeterminado `.js`
- `--out`: directorio de saída local, predeterminado `dist/i18n`
- `--s3`: subir os paquetes de idioma de produción á almacenaxe de obxectos e escribir o enlace devolto en `lang_map`, predeterminado `false`
- `--tran`: chamar a `tran` para traducir os termos antes da compilación, predeterminado `false`
- `--include-demo`: se se inclúen os termos do directorio `demo`, predeterminado `false`

### `tran`

Primeiro validar a sintaxe `.nt` dun só nivel e as variables de interpolación con [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), e despois chamar a [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) para traducir termos e documentación.

- `--dir`: array de directorios por traducir; se está baleiro e existe `i18n.nt`, execútase segundo as regras do ficheiro de configuración
- `-c, --conf`: especificar a ruta do ficheiro de configuración da tarefa
- `--from`: código do idioma orixe, predeterminado `zh`
- `-t, --to`: especificar o array de códigos de idioma de destino, admite separación por comas ou repetición de parámetros
- `--api-conf`: ruta do ficheiro de configuración da interface de modelo (por defecto lense `I18N_API_CONF` ou o directorio de configuración do sistema `i18n.site/api.nt`)
- `-j, --jobs`: límite global de concorrencia de tradución
- `--theirs`: cando existen marcas de conflito de Git, dar prioridade ao lado da fusión, predeterminado `false`
- `--purge`: baleirar a caché de traducións do directorio de destino e saír sen solicitar a interface de tradución, predeterminado `false`
- `--check`: executar a validación da estrutura `.nt` antes de traducir; pódese saltar con `--no-check`, predeterminado `true`
- `--plain`：forza a saída do progreso da tradución liña a liña; por defecto, a barra de progreso actualízase automaticamente no terminal, por defecto `false`
- `--quiet`：desactiva a saída en tempo real do progreso da tradución, por defecto `false`
- `--retry`：número de rondas de reintento automático de tradución cando algúns ficheiros fallan, por defecto `3`

## Interfaz de programación

Os módulos de cada subcomando atópanse en `@webc.site/cli/cmd/`. A función exportada por defecto recibe un obxecto de opcións ou argumentos posicionais, cuxos nomes corresponden á forma snake_case das opcións de liña de comandos.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, xera o directorio do compoñente e devolve o seu camiño absoluto.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Por defecto, `comp` está baleiro, `port` é `3000` e `host` é `127.0.0.1`. Devolve `{ web, url }`; o modo de sitio completo inclúe tamén o `conf` normalizado.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, con saída por defecto en `dist/dl`. Devolve `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, llee por defecto de `dist/dl` e escribe en `dist/pub`. O nome do paquete é `@webc.site/ui`. Devolve `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clona ou obtén o repositorio `webc` do directorio pai e crea ligazóns simbólicas de ruta relativa para os compoñentes e dependencias transitivas; devolve `{ created, skipped, repo, action }`; tamén exporta `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` e as constantes de estado `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, escanea por defecto `['ui']`, modo `prod`, saída `dist/i18n`. Devolve `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` é verdadeiro, devolve `{ cleared }`; en caso contrario, devolve os resultados da tradución do SDK. `on_progress(ev)` recibe eventos de progreso cuxos campos inclúen `kind`, `done`, `total`, `hit`, `fail`, `out` e `msg`. O módulo tamén exporta `progressRender(plain, out)`, que devolve a función de retorno de renderización do progreso.
- `cmd/site.js`: `site(cwd)` devolve unha tarefa de compilación do sitio coas funcións de retorno de tradución e de publicación de compoñentes xa configuradas; pódense seguir engadindo configuracións en cadea e chamar a `build()`.

Os valores predeterminados das opcións están centralizados en `@webc.site/cli/const.js`, incluíndo `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` e `DEFAULT_RETRY`.

## Ficheiros de configuración

### Configuración da tarefa de tradución `i18n.nt`

Cando se executa `webc tran` sen especificar `--dir`, búscase `i18n.nt` no directorio de traballo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: ruta ou patrón comodín do directorio `i18n` por examinar
- `from`: código do idioma orixe
- `to`: lista de códigos de idioma de destino; se se omite, tradúcese a todos os idiomas admitidos

A configuración da interface de modelo `api.nt`, o glosario `i18n.term.nt` e o mecanismo de caché de tradución xérestanse de forma unificada por [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variábeis de entorno para a carga na almacenaxe de obxectos

Ao executar `webc i18n --s3`, sobe os paquetes de idioma segundo o hash do contido a través de [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), usando `--suffix` para determinar se se escriben obxectos con extensión ou sen extensión.
