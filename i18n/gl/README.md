# webc

Sistema minimalista de compoñentes web funcionais sen cadros e cadea de ferramentas de construción.

Cada compoñente almacena o código fonte, os estilos, as entradas multilingües e o punto de entrada de vista previa nun directorio independente; durante a construción, permite xerar produtos ESM nativos sen dependencias de npm, que se poden descargar e modificar directamente ou importar en liña mediante `import` desde unha URL.

Baseado en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescribe en tempo de compilación as chamadas a `$i18n`; en desenvolvemento obtén os termos polo nome da clave, en publicación polo índice do array, e ao cambiar de lingua actualiza o texto da interface in situ sen recargar a páxina.

Durante o desenvolvemento, carga as entradas por compoñente e admite actualizacións en quente; tanto os paquetes publicados de forma independente como as demostracións dos compoñentes cargan preguizosamente, segundo sexa necesario, os paquetes de idioma correspondentes; o texto principal de todo o sitio agrúpase por idioma en ficheiros de hash de contido, que se poden cargar opcionalmente nun servizo de almacenamento de obxectos ou escribir nun directorio local.

## Guía de desenvolvemento

- [Proceso de desenvolvemento de compoñentes](./dev.md): arquitectura de reutilización de catro niveis, creación mediante esqueletos, escritura da lóxica e proceso de aceptación
- [Normas de estilo e deseño sen costuras](./styl.md): sistemas básicos `Lg`/`Bg`/`Btn`, prevención de conflitos de nomes de clases e normas de vidro líquido
- [Guía para escribir demostracións e depurar](./demo.md): vista previa sen backend, multilingüismo baixo demanda, actualizacións en quente e lista de comprobación para aceptación no navegador
- [Normas multilingües e de documentación durante a compilación](./i18n.md): formato das entradas, macro `$i18n`, actualización reactiva mediante fontes de datos dinámicas e tradución

## Instalación

Instalar a ferramenta de liña de comandos de forma global (é necesario instalar previamente [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Ao desenvolver a partir do código fonte deste repositorio, despois de instalar as dependencias pódese executar rapidamente mediante o script:

```sh
bun i
bun dev
bun test
```

## Uso

Crear un compoñente, iniciar a vista previa do sitio de presentación, construír nun par de pasos un paquete de compoñentes independente e descargalo no proxecto consumidor:

```sh
# Crear o esqueleto dun novo compoñente
webc new Alert

# Iniciar a vista previa do sitio que presenta todos os compoñentes (acceder en http://127.0.0.1:3000)
webc dev

# Iniciar a depuración illada dun único compoñente (acceder en http://127.0.0.1:3000)
webc dev Copy

# Construír e previsualizar localmente un sitio estático independente (HTML + Islands + paquetes de idioma de demostración cargados preguizosamente)
webc site --preview

# Primeiro paso: construír en dist/dl un compoñente descargable, lexible e sen dependencias de npm
webc dl

# Segundo paso: construír en dist/pub un paquete de dous niveis con referencias mediante URL en liña e publicación en npm a partir de dist/dl
webc pub

# Descarga sen npm de compoñentes e as súas dependencias desde CDN ou directorio local a ext/webc (sen modificar package.json)
webc add Copy Toast
```

Tamén se pode importar directamente no navegador ou no código frontend mediante unha URL en liña o produto construído no segundo paso (os compoñentes de estilo puro só se importan polos seus efectos secundarios):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Estrutura do paquete

- [@webc.site/3d](../../pkg/3d/): compresor de shaders WGSL, cargador de Rspack e ferramentas de referencia de validación de WebGPU, consulte a [documentación de ferramentas 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): ferramenta de liña de comandos que integra a creación de esqueletos, a depuración, a tradución, a construción en dous pasos, a descarga sen npm e o proceso de empaquetado de sitios estáticos
- [@webc.site/compile](../../pkg/compile/): compilador de árbores de sintaxe abstracta para `$i18n`, escáner de dependencias de importación e validador de compilación de paquetes de idioma `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Compilador de plantillas Pug que xera funcións de renderizado HTML no lado do servidor e módulos de DOM incremental para o navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): complemento de [Rsbuild](https://rsbuild.dev/) que integra a validación de Stylus, o xerador de inicio común e a conversión de compilación de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sitios estáticos e subpaquetes de demostración baseado en Pug e Markdown; ver [interface de construción do sitio](../../pkg/site/i18n/zh/README.md)

## Directorios de compoñentes

- `ui/<nome do módulo>/`: todos os módulos de primeira clase que se poden referenciar e descargar de forma independente agrúpanse directamente en [ui/](../../ui/):
  - Ferramentas puras de JS (nomenclatura camelCase, como [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) etc.): por defecto só inclúen `_.js` e `i18n/<idioma>/README.md` (módulos que requiren proba interactiva como `dom` tamén poden incluír `demo/`), sen `_.styl`
  - Compoñentes básicos de estilo (clase `style`, con nomenclatura PascalCase): só inclúen `_.styl` e un punto de entrada de efectos secundarios `_.js` sen ningunha exportación de JS (importa os seus propios estilos e os estilos básicos das súas dependencias), incorpórano directamente mediante `import 'https://.../Load.js'`
  - Compoñentes interactivos e de maquetación (clase `ui`, con nomenclatura PascalCase): inclúen `_.js`, `_.styl`, `i18n/<idioma>/README.md` e `demo/`, e exportan unha interface de funcións puras para a súa montaxe
  - `i18n/<idioma>/_.nt`: entradas clave-valor dispostas nunha soa capa, compatibles coa interpolación de plantillas de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punto de entrada independente para a vista previa e entradas exclusivas de demostración en `demo/i18n/<idioma>/_.nt`; illadas automaticamente ao construír os paquetes de compoñentes `dl`/`pub` e os paquetes de idioma do sitio principal, sen incluírse na páxina inicial
- `site/`: capa de montaxe do sitio de presentación de compoñentes; véxase [site/](../../site/), que constrúe a estrutura xeral e as illas interactivas de todo o sitio a partir de [site.nt](../../site/site.nt) e plantillas Pug

## Compoñentes integrados

### Estilos básicos

- [Badge](../../ui/Badge/): etiqueta de distintivo de vidro líquido
- [Bg](../../ui/Bg/): fondo de lenzo sedoso, sen costuras e con iluminación suave
- [Btn](../../ui/Btn/): sistema unificado de botóns de vidro líquido
- [DocGrid](../../ui/DocGrid/): estilos de cuadrícula para documentos de dúas ou tres columnas
- [Hero](../../ui/Hero/): estilos de disposición adaptiva da primeira pantalla da páxina de inicio
- [Lg](../../ui/Lg/): materiais básicos e tokens de deseño de vidro líquido
- [Load](../../ui/Load/): animación circular de carga en CSS puro e contedor de marcador de posición

### Compoñentes interactivos

- [Bar](../../ui/Bar/) barra de progreso de carga superior con retardamento na visualización
- [Back](../../ui/Back/): botón circular de retroceso con efecto de vidro esmerilado
- [Box](../../ui/Box/): caixa modal emerxente (admite máscara, botón de peche e peche con Esc)
- [BoxMd](../../ui/BoxMd/) mostra documentación Markdown multilingüe nun caixa de diálogo
- [Auth](../../ui/Auth/) xestiona sesións multiusuario e integra, segundo as necesidades, acceso por correo, teléfono, iniciación de sesión con terceiros, rexistro e restablecemento de contrasinal
- [Captcha](../../ui/Captcha/) Integración dun captcha de selección por clic mediante callback; admite integración embebida, caixa de diálogo e demostración sen conexión
- [Captcha.api](../../ui/Captcha.api/) Integración dun captcha mediante HTTP binario; inclúe un exemplo de servidor con Bun
- [Card](../../ui/Card/): tarxetas e listas de vidro esmerilado sen costuras
- [CmdTab](../../ui/CmdTab/): contedor para alternar entre a pestana da liña de comandos e a das fontes de instalación
- [Copy](../../ui/Copy/): compoñente de botón con icona para copiar cun só clic (con indicación en globo e reinicio automático)
- [Http404](../../ui/Http404/) ofrece unha páxina 404 interactiva e un enlace de retroceso
- [I18n](../../ui/I18n/): botón para alternar entre idiomas e ventá emerxente de selección con desprazamento virtual
- [Input](../../ui/Input/): campo de entrada con efecto de vidro líquido e etiqueta flotante (compatible con RTL e estado de erro)
- [InputCode](../../ui/InputCode/) envía códigos de verificación e xestiona a conta atrás de reenvío por conta
- [InputPassword](../../ui/InputPassword/) campo de contrasinal con alternancia entre mostrar e ocultar
- [Menu](../../ui/Menu/): menú de navegación lateral con efecto de vidro esmerilado
- [Nav](../../ui/Nav/): barra de navegación flotante transparente e adherida á parte superior
- [NavMenu](../../ui/NavMenu/): barra de navegación superior adaptativa e menú engurrable para dispositivos móbiles
- [LinkMenu](../../ui/LinkMenu/) Menú de enlaces externos da barra superior, con soporte para iconas de plataformas e acceso directo a un único enlace
- [Pop](../../ui/Pop/): compoñente lixeiro de indicacións en globos flotantes con efecto de vidro
- [Scroll](../../ui/Scroll/): contedor lixeiro con barra de desprazamento virtual superposta
- [Search](../../ui/Search/): compoñente de busca global no panel de comandos (compatible co cambio de idioma sen recargar)
- [DropMenu](../../ui/DropMenu/) abre operacións cun botón triangular, con soporte para navegación por teclado e contedores de desprazamento
- [DropChoice](../../ui/DropChoice/) menú despregable de selección única que marca a opción actual cunha frecha á esquerda
- [DropGrid](../../ui/DropGrid/) Desprega mediante un botón triangular un menú de iconos con disposición automática
- [DropBar](../../ui/DropBar/) Recolle nun menú os botóns de icona que non caben en base á anchura da liña
- [Select](../../ui/Select/): selector despregable con efecto de vidro líquido (compatible coa actualización dinámica das opcións)
- [Side](../../ui/Side/): paneis engurrables de vidro esmerilado que se desprazan cara á esquerda ou á dereita
- [Tab](../../ui/Tab/): compoñente para alternar entre pestañas (compatible con cantos cóncavos sen interrupcións, actualización de pestañas e persistencia)
- [TagFilter](../../ui/TagFilter/) Filtra as tarxetas da liña temporal por etiquetas
- [Timeline](../../ui/Timeline/): barra lateral de liña temporal de blogs agrupada por anos e menú engurrable para dispositivos móbiles
- [Toast](../../ui/Toast/): barra lixeira de mensaxes apiladas (compatible cos estados normal e de erro)
- [Toc](../../ui/Toc/): panel flotante de índice que se despraza xunto co contido e destaca os elementos correspondentes

### Maquetación do contido

- [Code](../../ui/Code/): contedor para mostrar código en tons claros e copialo cun só clic
- [H1](../../ui/H1/): título centralizado con degradado metálico
- [Md](../../ui/Md/): compoñente lixeiro e seguro para renderizar Markdown (con botón para copiar bloques de código integrados)
- [O](../../ui/O/): subtítulo de sección cun anel azul

### Recursos 3D

- [Logo3d](../../ui/Logo3d/): logotipo 3D da páxina de inicio do sitio, con soporte para entrada en diagonal, efecto rebote ao pasar o rato e reprodución ao facer clic
- [Stage3d](../../ui/Stage3d/): contenedor de conmutación entre canvas 3D e imaxe estática de reserva
- [Text3d](../../ui/Text3d/): renderizado de texto tridimensional multilingüe
- [TextReveal](../../ui/TextReveal/): animación de revelación carácter a carácter e palabra a palabra
- [Word3d](../../ui/Word3d/): logotipo tridimensional sincronizado co icono

### Ferramentas en JS puro

- [$i18n](../../ui/$i18n/) Carga paquetes de idioma, cambia o idioma e subscríbese aos cambios nos termos; para máis detalles, véxase [Tempo de execución multilingüe](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Reutiliza nodos, eventos e funcións de desmontaxe
- [ease](../../ui/ease/): progreso de animación, interpolación e funcións de easing
- [key](../../ui/key/): detección do estado de entrada do teclado e activación accesible
- [lazyMount](../../ui/lazyMount/): carga diferida mediante intersección do viewport de demostracións ou módulos de elevado custo
- [link](../../ui/link/): intercepción de ligazóns do mesmo dominio e marcado `_blank` para ligazóns externas
- [markdown](../../ui/markdown/): analizador Markdown baseado nunha máquina de estados sen expresións regulares e filtro de seguridade
- [math](../../ui/math/): compilador de TeX a MathML sen expresións regulares, cargado baixo demanda
- [net](../../ui/net/): Configura o prefixo da API do sitio, as funcións de transporte e as devolucións de chamadas de erro HTTP
- [outTap](../../ui/outTap/): monitorización de clics fóra dun elemento
- [router](../../ui/router/) Xestiona o roteamento do lado do cliente, a carga de páxinas e o cambio de vistas
- [rx](../../ui/rx/): contedor reactivos minimalista para valores e subscricións derivadas
- [scrollHide](../../ui/scrollHide/): oculta ao desprazarse cara abaixo e mostra ao desprazarse cara arriba
- [scrollSpy](../../ui/scrollSpy/): monitorización da posición dos títulos do documento durante o desprazamento
- [store](../../ui/store/): lectura e escritura de claves e valores de forma persistente no dispositivo
- [textFit](../../ui/textFit/): medición en canvas fóra de pantalla e autoaxuste do tamaño da letra mediante programación dinámica
- [textSegment](../../ui/textSegment/): segmentación de texto por palabras e grafemas
- [wgpu](../../ui/wgpu/): primitivas lixeiras de tempo de execución de WebGPU e fragmentos de shaders compartidos

## Probas e validación

Executando `bun test` no directorio raíz do repositorio pódese executar o conxunto completo de probas, que abrangue:

- reescritura en tempo de compilación de `$i18n`, escaneo de dependencias, illamento dos límites dos termos en `demo/` e validación de `.nt`
- tempo de execución de compoñentes sen cabeza, analizador Markdown/MathML sen expresións regulares e cambio de idioma en tempo real
- construción de distribución en dous pasos (`dl` -> `pub` -> `add`), fluxo da CLI e construción dun sitio estático independente para mostras

## Configuración da tradución

Ao executar `webc tran` ou pasar `--tran` no comando de construción, tradúcense os termos `.nt` e a documentación mediante [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplo de [i18n.nt](../../i18n.nt) no directorio raíz do repositorio:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: comodín para o directorio de traducións a escanear
- `from`: código do idioma de orixe
- `to`: lista de códigos dos idiomas de destino; se se omite, tradúcese a todos os idiomas de destino integrados na ferramenta

Para consultar a documentación das interfaces de cada subpaquete e a lista completa de parámetros da liña de comandos, véxase a [documentación da CLI](../../pkg/cli/i18n/zh/README.md).
