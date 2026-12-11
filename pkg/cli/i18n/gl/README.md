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

Construción en dous pasos de compoñentes independentes sen dependencias npm e descarga no directorio de destino:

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

### `site`

Compilar un sitio de visualización de compoñentes estático publicable, xerando HTML multilingüe, `/ls/<lang>.json`, paquetes de idioma de demostración independentes para cada compoñente en `/i18n/demo/<Comp>/<lang>.js` e o paquete de publicación de compoñentes en liña en `/c/`.

- `--ui-dir`: directorio raíz da biblioteca de compoñentes, predeterminado `ui`
- `--site-dir`: directorio de código fonte do sitio de demostración, predeterminado `site`
- `--conf, -c`：ruta do ficheiro de configuración do sitio; por defecto, lée `<site-dir>/site.nt`
- `--from`: código do idioma orixe, predeterminado `zh`
- `--ext`：extensión dos enlaces de ruta (por exemplo, `.html` ou unha cadea baleira)
- `--out`: directorio de saída, predeterminado `dist/site`
- `--suffix`: sufixo do nome de ficheiro dos paquetes de idioma por contido, predeterminado `.js`
- `--s3`：subir os paquetes de idioma de produción do sitio principal a un servizo de almacenamento de obxectos mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); por defecto, `false`
- `--tran`：antes de compilar, executar primeiro a tradución incremental `tran` (se existe un `i18n.nt` no directorio raíz, realizar unha tradución completa segundo as súas regras); por defecto, `false`
- `--preview`：tras compilar, iniciar un servizo local de vista previa HTTP (incluída a redirección 404); por defecto, `false`
- `--port`: porto de previzualización local, predeterminado `4173`
- `--host`: enderezo do anfitrión para a previzualización local, predeterminado `127.0.0.1`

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

Cando se activa `--s3`, os paquetes de idioma súbense por hash de contido mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); o `--suffix` determina se se escribe un obxeto con extensión ou sen sufixo.
