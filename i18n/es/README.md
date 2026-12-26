# webc

Sistema ultraminiestro de componentes web funcionales sin framework y toolchain de construcción.

Cada componente se almacena en un directorio independiente con código fuente, estilos, entradas multilingües y punto de entrada de vista previa; en la fase de compilación se admite la generación de artefactos ESM nativos con cero dependencias de npm, listos para descargar y modificar o importar mediante URL en línea `import`.

Basado en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescribe las llamadas a `$i18n` en tiempo de compilación; en desarrollo, busca palabras por nombre de clave; en producción, las busca por índice de arreglo; al cambiar de idioma, actualiza el texto de la interfaz in situ sin recargar la página.

En la fase de desarrollo, las entradas se cargan bajo demanda por componente y se soporta la actualización en caliente; los paquetes de publicación independientes y las demostraciones de componentes cargan de forma perezosa, por componente, los paquetes de idioma correspondientes; el texto principal de todo el sitio se combina por idioma en archivos de hash de contenido, que pueden subirse opcionalmente a un almacenamiento de objetos o escribirse en un directorio local.

## Guía de desarrollo

- [Flujo de desarrollo de componentes](./dev.md): arquitectura de reutilización en cuatro capas, creación con andamiaje, redacción de lógica y flujo de aceptación
- [Estilos y diseño sin costuras](./styl.md): sistema base de `Lg`/`Bg`/`Btn`, prevención de conflictos de nombres de clases y especificación de vidrio líquido
- [Guía de escritura y depuración de demostraciones](./demo.md): vista previa sin backend, multilingüe bajo demanda, actualización en caliente y lista de verificación de aceptación en el navegador
- [Especificación de internacionalización en tiempo de compilación y documentación](./i18n.md): formato de entradas, macro `$i18n`, actualización reactiva de fuentes de datos dinámicas y traducción

## Instalación

Instalación global de la herramienta de línea de comandos (requiere instalar primero [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Al desarrollar en el código fuente de este repositorio, tras instalar las dependencias puede ejecutarse rápidamente mediante scripts:

```sh
bun i
bun dev
bun test
```

## Uso

Crear un componente, iniciar la vista previa del sitio de demostración, compilar en dos pasos un paquete de componente independiente y descargarlo en el proyecto consumidor:

```sh
# Crear el andamiaje de un nuevo componente
webc new Alert

# Inicia la vista previa del sitio de demostración de todos los componentes (acceder en el navegador a http://127.0.0.1:3000)
webc dev

# Inicia la depuración aislada de un solo componente (acceder en el navegador a http://127.0.0.1:3000)
webc dev Copy

# Construir y previsualizar localmente un sitio de presentación estática independiente (HTML + Islands + carga perezosa de paquetes de idioma de demostración)
webc site --preview

# Paso 1: compilar un componente legible, con cero dependencias de npm, descargable en dist/dl
webc dl

# Paso 2: compilar desde dist/dl un paquete de doble capa (referencia por URL en línea y publicación en npm) en dist/pub
webc pub

# Descarga componentes y sus dependencias desde CDN o directorio local con cero npm a ext/webc (sin modificar package.json)
webc add Copy Toast
```

También se puede importar directamente en el navegador o en el código frontend el artefacto de compilación del segundo paso mediante una URL en línea (los componentes de solo estilo se importan únicamente como efecto secundario):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Estructura de paquetes

- [@webc.site/3d](../../pkg/3d/)：Compresor de shaders WGSL, cargador de Rspack y herramienta de validación y benchmarks de WebGPU, véase la [documentación de herramientas 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): herramienta de línea de comandos que integra el andamiaje, la depuración, la traducción, la construcción en dos pasos, la descarga sin npm y el flujo de empaquetado de sitios estáticos
- [@webc.site/compile](../../pkg/compile/): compilador de AST para `$i18n`, escáner de dependencias importadas y validador de compilación de paquetes de idioma `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Compilador de plantillas Pug que genera funciones de renderizado de HTML en el servidor y módulos de DOM incremental en el navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin de [Rsbuild](https://rsbuild.dev/) que integra la validación de Stylus, el generador de arranque común y la transformación de compilación de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sitios estáticos y subpaquetización de demostraciones basado en Pug y Markdown; ver [interfaz de construcción del sitio](../../pkg/site/i18n/zh/README.md)

## Catálogo de componentes

- `ui/<nombre_del_módulo>/`: todos los módulos de primera clase que pueden citarse y descargarse de forma independiente se agrupan en [ui/](../../ui/):
  - Utilidades en JS puro (nomenclatura en camelCase, p. ej. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), etc.): por defecto solo contiene `_.js` e `i18n/<idioma>/README.md` (los módulos que requieren prueba interactiva, como `dom`, pueden incluir también `demo/`), sin `_.styl`
  - Componentes de estilo base (tipo `style`, nomenclatura PascalCase): solo contienen `_.styl` y el punto de entrada de efecto secundario `_.js` sin ninguna exportación JS (importa sus propios estilos y los estilos base de los que depende), se referencian directamente mediante `import 'https://.../Load.js'`
  - Componentes de interacción y maquetación (tipo `ui`, nomenclatura PascalCase): incluyen `_.js`, `_.styl`, `i18n/<idioma>/README.md` y `demo/`, y exportan una interfaz de montaje de funciones puras
  - `i18n/<idioma>/_.nt`: entradas de clave-valor planas de un solo nivel, compatibles con interpolación de plantillas de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punto de entrada para previsualizaciones independientes y entradas exclusivas de demostración en `demo/i18n/<idioma>/_.nt`; se aíslan automáticamente al construir los paquetes de componentes `dl`/`pub` y los paquetes de idioma del sitio principal, sin empaquetarse en la página de inicio
- `site/`: capa de ensamblaje del sitio de presentación de componentes, véase [site/](../../site/); ensambla el esqueleto del sitio completo y las islas de interactividad basándose en [site.nt](../../site/site.nt) y plantillas Pug

## Componentes integrados

### Estilos base

- [Badge](../../ui/Badge/): etiqueta de insignia de cristal líquido
- [Bg](../../ui/Bg/): fondo de lienzo de seda con luz suave sin costuras
- [Btn](../../ui/Btn/): sistema unificado de botones de vidrio líquido
- [DocGrid](../../ui/DocGrid/): estilos de diseño de cuadrícula para documentos de dos y tres columnas
- [Hero](../../ui/Hero/)：Estilo de diseño adaptable para el primer vistazo de la página de inicio
- [Lg](../../ui/Lg/): material base de vidrio líquido y tokens de diseño
- [Load](../../ui/Load/): animación de carga circular en CSS puro y contenedor de marcador de posición

### Componentes de interacción

- [Bar](../../ui/Bar/): barra de progreso de carga superior con presentación diferida
- [Back](../../ui/Back/): botón circular de retorno con efecto cristal esmerilado
- [Box](../../ui/Box/): cuadro de diálogo modal (con soporte para máscara, botón de cierre y cierre con Esc)
- [BoxMd](../../ui/BoxMd/): muestra documentos Markdown multilingües en un modal
- [Auth](../../ui/Auth/): gestiona sesiones de múltiples cuentas; integra acceso por correo, teléfono, inicio de sesión de terceros, registro y restablecimiento de contraseña según se necesite
- [Captcha](../../ui/Captcha/) Integra el captcha de selección por clic mediante callback; admite modo incrustado, modal y demostración sin conexión
- [Captcha.api](../../ui/Captcha.api/) Integra el captcha mediante HTTP binario; incluye ejemplo de servidor con Bun
- [Card](../../ui/Card/): tarjetas y listas de cristal esmerilado sin costuras
- [CmdTab](../../ui/CmdTab/): contenedor de pestañas para alternar entre comandos de línea y fuentes de instalación
- [Copy](../../ui/Copy/): componente de botón de icono para copiar con un clic (con burbuja de aviso y restablecimiento automático)
- [Http404](../../ui/Http404/): proporciona una página 404 interactiva con enlace de regreso
- [I18n](../../ui/I18n/): botón de cambio de idioma y ventana de selección con desplazamiento virtual
- [Input](../../ui/Input/): campo de entrada de cristal líquido con etiqueta flotante (compatible con RTL y estado de error)
- [InputCode](../../ui/InputCode/): envía códigos de verificación y gestiona la cuenta atrás de reenvío por cuenta
- [InputPassword](../../ui/InputPassword/): campo de entrada de contraseña que puede alternar entre visible y oculta
- [Menu](../../ui/Menu/): menú de navegación lateral de cristal esmerilado
- [Nav](../../ui/Nav/): barra de navegación transparente, flotante y fija en la parte superior
- [NavMenu](../../ui/NavMenu/): barra de navegación superior responsiva y menú desplegable para dispositivos móviles
- [LinkMenu](../../ui/LinkMenu/) Menú de enlaces externos de la barra superior, admite iconos de plataforma y acceso directo a un solo enlace
- [Pop](../../ui/Pop/): componente ligero de burbuja flotante de vidrio para avisos
- [Scroll](../../ui/Scroll/): contenedor ligero de barra de desplazamiento con superposición virtual
- [Search](../../ui/Search/): componente de búsqueda de panel de comandos global (con actualización sin recargar al cambiar de idioma)
- [DropMenu](../../ui/DropMenu/): expande operaciones mediante un botón de triángulo, con soporte para navegación por teclado y contenedor desplazable
- [DropChoice](../../ui/DropChoice/): menú desplegable de selección única con una flecha izquierda que indica la opción actual
- [DropGrid](../../ui/DropGrid/): expande un menú de iconos con distribución automática mediante un botón de triángulo
- [DropBar](../../ui/DropBar/): recoge en un menú los botones de iconos que no caben según el ancho de la fila
- [Select](../../ui/Select/): selector desplegable de vidrio líquido (con actualización dinámica de opciones)
- [Side](../../ui/Side/): panel desplegable de cristal esmerilado que se desliza desde la izquierda o la derecha
- [Tab](../../ui/Tab/): componente de pestañas (compatible con esquinas cóncavas sin costuras, actualización de pestañas y persistencia)
- [TagFilter](../../ui/TagFilter/): filtra tarjetas de línea de tiempo por etiqueta
- [Timeline](../../ui/Timeline/): barra lateral de línea de tiempo de blog agrupada por años y menú desplegable para dispositivos móviles
- [Toast](../../ui/Toast/): barra de mensaje apilada y ligera (con estados normal y de error)
- [Toc](../../ui/Toc/): panel de índice flotante que sigue el desplazamiento del contenido y resalta las secciones

### Tipografía de contenido

- [Code](../../ui/Code/): contenedor de visualización de código en claro con copia en un clic
- [H1](../../ui/H1/): encabezado de título centrado con degradado metálico
- [Md](../../ui/Md/): componente ligero y seguro de renderizado de Markdown (incluye botón de copiar en bloques de código hidratados)
- [O](../../ui/O/): subtítulo de sección con anillo azul circular

### Activos 3D

- [Logo3d](../../ui/Logo3d/)：Logotipo 3D de la página de inicio del sitio, con entrada en corte diagonal, hover con rebote y reproducción al hacer clic
- [Stage3d](../../ui/Stage3d/)：Contenedor de conmutación entre lienzo 3D e imagen estática de respaldo
- [Text3d](../../ui/Text3d/)：Renderizado de texto 3D multilingüe
- [TextReveal](../../ui/TextReveal/)：Animaciones de revelado carácter a carácter y palabra a palabra
- [Word3d](../../ui/Word3d/)：Wordmark 3D sincronizado con el icono

### Herramientas JS puras

- [$i18n](../../ui/$i18n/): carga paquetes de idioma, cambia de idioma y se suscribe a cambios de entradas; ver [tiempo de ejecución multilingüe](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/): reutilización de nodos, eventos y funciones de desmontaje
- [ease](../../ui/ease/)：Progreso de animación, interpolación y funciones de easing
- [key](../../ui/key/): detección del estado de entrada por teclado y activación de accesibilidad
- [lazyMount](../../ui/lazyMount/): montaje perezoso por intersección de vistas para demostraciones o módulos de alto coste
- [link](../../ui/link/): interceptación de enlaces del mismo origen y marcado de enlaces externos con `_blank`
- [markdown](../../ui/markdown/): analizador de Markdown basado en máquina de estados sin expresiones regulares y filtro de seguridad
- [math](../../ui/math/): compilador de TeX a MathML sin expresiones regulares, cargado bajo demanda
- [net](../../ui/net/): configura el prefijo de la API del sitio, la función de transporte y el callback de error HTTP
- [outTap](../../ui/outTap/): escucha de clics fuera del elemento
- [router](../../ui/router/): gestiona enrutamiento del lado del cliente, carga de páginas y conmutación de vistas
- [rx](../../ui/rx/): contenedor de valores reactivos minimalista y suscripción derivada
- [scrollHide](../../ui/scrollHide/): ocultar al hacer scroll hacia abajo y mostrar al hacerlo hacia arriba
- [scrollSpy](../../ui/scrollSpy/): escucha de desplazamiento para detectar la posición de los títulos del documento
- [store](../../ui/store/): lectura y escritura persistente local de pares clave-valor
- [textFit](../../ui/textFit/)：Medición en lienzo fuera de pantalla y adaptación del tamaño de fuente mediante programación dinámica
- [textSegment](../../ui/textSegment/)：Segmentación de texto por palabras y grafemas
- [wgpu](../../ui/wgpu/)：Primitivas ligeras de tiempo de ejecución de WebGPU y fragmentos de shader compartidos

## Pruebas y validación

Ejecutar `bun test` en la raíz del repositorio inicia el conjunto completo de pruebas, que cubre:

- Reescritura en tiempo de compilación de `$i18n`, escaneo de dependencias, aislamiento de límites de entradas en `demo/` y validación de `.nt`
- Entorno de ejecución de componentes sin encabezado, analizador de Markdown/MathML sin expresiones regulares y conmutación multilingüe en tiempo real
- Compilación de distribución en dos pasos (`dl` -> `pub` -> `add`), flujo CLI y compilación del sitio estático de demostración independiente

## Configuración de traducción

Al ejecutar `webc tran` o al pasar `--tran` en el comando de construcción, se traducen las entradas `.nt` y la documentación mediante [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ejemplo de [i18n.nt](../../i18n.nt) en la raíz del repositorio:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: comodín para los directorios a escanear para traducción
- `from`: código del idioma de origen
- `to`: lista de códigos de idiomas de destino; si se omite, se traduce a todos los idiomas de destino incluidos en la herramienta

La documentación de interfaces de cada subpaquete y la lista completa de parámetros de línea de comandos está disponible en [Documentación CLI](../../pkg/cli/i18n/zh/README.md).
