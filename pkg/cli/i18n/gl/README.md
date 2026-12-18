# @webc.site/cli

A ferramenta de liña de comandos `webc` encárgase da xeración de esqueletos de compoñentes, da depuración con actualización en quente, da compilación en dous pasos de compoñentes Web independentes, da descarga e instalación de compoñentes sen npm, da compilación de traducións multilingües e da creación de sitios de visualización estática.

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

Executa `webc add api` para instalar a configuración predeterminada de solicitudes de sitio, códigos de verificación e xanelas de entrada de sesión. Cada módulo que participa na inicialización mantén o seu propio `default.js`; despois de modificacións locais, unha reinstalación conserva eses cambios. Usar `--force` sobrescribe as modificacións locais. Ver máis en [Inicialización global do sitio](https://webc.site/zh/ui/api).

Construción en dous pasos de compoñentes independentes, descargados no directorio obxectivo.

```sh
# Primeira fase: compilar ui/ en compoñentes descargables, legibles, de rutas relativas e sen dependencias npm (dist/dl)
webc dl

# Segunda fase: xerar desde dist/dl produtos minificados con importación en liña por URL, destinados a publicación en CDN/npm (dist/pub)
webc pub

# Descargar Copy e os seus compoñentes dependentes desde o CDN npm predeterminado a src/ui (sen modificar package.json)
webc add Copy

# Descargar só os idiomas especificados segundo a necesidade, con orixe ou directorio de saída personalizados
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Xerar no directorio de compoñente especificado o esqueleto dun compoñente puramente funcional e crear ao mesmo tempo `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` e `demo/i18n/<from>/_.nt`.

- `<name>`: argumento posicional obrigatorio, nome do compoñente
- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--from`: código do idioma orixe, predeterminado `zh`

### `dev [comp]`

Iniciar o servidor de desenvolvemento para a depuración illada dun único compoñente ou para o sitio de visualización.

- `[comp]`: nome de compoñente opcional; se se omite, iníciase o servizo de demostración do sitio completo
- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--site-dir`: directorio de código fonte do sitio de demostración, predeterminado `site`
- `--conf, -c`：ruta do ficheiro de configuración do sitio; por defecto, lée `<site-dir>/site.nt`
- `--from`: código do idioma orixe, predeterminado `zh`
- `--ext`：substitúe a extensión das rutas do sitio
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

### `add <comp..>`

Descargar compoñentes sen dependencias npm e dependencias transitivas dos produtos `dl` da primeira fase ao directorio de destino, sen modificar o `package.json` do anfitrión, e manter un `cache.csv` no directorio de saída para protexer os ficheiros modificados manualmente a nivel local (ao detectar modificacións locais, omítense por defecto, sen sobrescribir).

- `<comp..>`: argumento posicional obrigatorio, admite nome de compoñente (`Copy`), nome calificado de paquete (`@scope/pkg@ver/Comp`) ou URL en liña
- `--from, --src`：orixe do compoñente; admite nomes de paquetes npm, directorios locais ou enderezos HTTP remotos; por defecto, `@webc.site/ui`
- `-o, --out`: directorio de escritura de destino, predeterminado `src/ui`
- `--lang`: especificar a lista de códigos de idioma a descargar (o idioma orixe de refugio mantense sempre; se se omite, descárganse todos os idiomas dispoñibles)
- `--force`: sobrescribir forzosamente cando existen ficheiros modificados manualmente a nivel local, predeterminado `false`

Os compoñentes multilingües dependen da importación relativa `$i18n/_.js`. `webc dl` compila a entrada do compoñente, os módulos auxiliares de JS referenciados na entrada e a macro `$i18n` en `default.js`. `webc add` instala automaticamente dito módulo; para instalalo por separado, use `webc add '$i18n'`. Unha vez publicado nun CDN, corresponde a `$i18n.js`.

### `site [mode]`

Usa `webc site app`, `webc site page` ou `webc site s3` para seleccionar o modo de construción. Se se omite, constrúese `page`. Dentro do repositorio, pode substituír `webc site` por `bun site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` é apropiado para WebView en dispositivos móbiles. A entrada usa rutas en formato `#/zh/doc/dev`. Os datos da páxina, as demos, as entradas de glosario e as dependencias de código incrustanse nun único JS. O estilo inclúese no paquete e úsanse fontes de sistema. A interface de negocio segue a ser proporcionada pola aplicación.
- `page` despregue todo `page/` na raíz do sitio. Cada ruta xera por defecto un `index.html` no seu directorio; acceder a `/zh/doc/dev` permite ler o documento prerenderizado. As transicións internas cargan JSON segundo a demanda. Mántense o 404, o RSS, o mapa do sitio, os iconos e o paquete de compoñentes en `/c/`.
- `s3` primeiro sobe os obxectos de `assets/` ao dominio de recursos independente segundo o Content-Type anotado en `mime.json`, e despois publica `www/`. O dominio de recursos debe permitir a lectura entre dominios do sitio principal, e a área de acción das cookies do sitio principal debe excluir o dominio de recursos. O HTML e os ficheiros SEO permancen no sitio principal.

Escrebe a configuración de publicación en `site/site.nt`; ao cambiar de modo, só se pasa o nome do modo.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` é o directorio raíz de saída compartido polos tres modos. `ui_dir` especifica o directorio da biblioteca de compoñentes, e `from` especifica o idioma de orixe.
- `page.prefix` especifica a ruta de recursos, predeterminada en `/a/`. Se se cambia a `/static/`, os recursos tamén se escribirán en `page/static/`.
- En `s3.prefix` indícase o dominio e a ruta de recursos independente. Substitúe o dominio de exemplo antes de publicar. Establecer `s3.extensionless` en `false` conserva as extensións orixinais dos ficheiros.
- En ambos os modos web pode establecerse `ext: .html` para conservar a extensión da páxina, e `cdn_out` para especificar un directorio de saída de recursos separado. O directorio de saída resólvese en relación ao directorio de traballo; límpase durante a construción, polo que use un directorio dedicado.
- Establecer `tran: true` a nivel superior permite executar traducións incrementais antes da construción; desactivado por defecto.

`publish` apunta a un ficheiro de configuración JS no mesmo directorio que `site.nt`, cargado durante a construción. O exemplo seguinte fai que Page empaquete as dependencias e que S3 cargue `icode` da versión especificada desde jsDelivr. Se Page tamén usa o mesmo mapa, engada `page: { importmap }` no obxecto de exportación.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- As claves de `importmap` poden coincidir exactamente cun módulo, ou usar un prefijo de paquete rematado en `/` para corresponder a subcaminos. O valor dun mapeo de prefijo tamén debe rematar en `/`. Se se omite o mapeo, úsanse dependencias locais empacadas. App empaca sempre as dependencias.
- Por defecto só se escribe no disco. Para subir durante a construción, engada `async upload(key, buf, mime)` a `s3` na configuración JS. Escriba `buf` intacto no obxecto correspondente a `prefix + key`, establecendo o Content-Type como `mime`. O construtor agarda polo remate da subida; se falla, debe lanzar unha excepción. O valor devolto non se usa para a denominación.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, con `comp` baleiro, `port` con valor por defecto `3000` e `host` con valor por defecto `127.0.0.1`. Devolve `{ web, url }`; no modo de sitio completo tamén inclúe `conf` normalizado.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, con saída por defecto en `dist/dl`. Devolve `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, llee por defecto de `dist/dl` e escribe en `dist/pub`. O nome do paquete é `@webc.site/ui`. Devolve `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, con fonte por defecto `@webc.site/ui` e saída `src/ui`. `fetchFn` permite substituír as solicitudes de rede, e `cdn_li` especifica a lista de anfitrións do CDN. Devolve `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, escanea por defecto `['ui']`, modo `prod`, saída `dist/i18n`. Devolve `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` é verdadeiro, devolve `{ cleared }`; en caso contrario, devolve os resultados da tradución do SDK. `on_progress(ev)` recibe eventos de progreso cuxos campos inclúen `kind`, `done`, `total`, `hit`, `fail`, `out` e `msg`. O módulo tamén exporta `progressRender(plain, out)`, que devolve a función de retorno de renderización do progreso.
- `cmd/site.js`: `site(cwd)` devolve unha tarefa de compilación do sitio coas funcións de retorno de tradución e de publicación de compoñentes xa configuradas; pódense seguir engadindo configuracións en cadea e chamar a `build()`.

Os valores por defecto das opcións concéntranse en `@webc.site/cli/const.js` e inclúen `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` e `DEFAULT_RETRY`.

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
