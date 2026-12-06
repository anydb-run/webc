# webc

Sistema de componentes funcionales sin framework y cadena de herramientas de compilación para Web y Lynx.

Cada componente se almacena en un directorio independiente con código fuente, estilos, entradas multilingües y punto de entrada de vista previa; en la fase de compilación se admite la generación de artefactos ESM nativos con cero dependencias de npm, listos para descargar y modificar o importar mediante URL en línea `import`.

Basado en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescribe en tiempo de compilación las llamadas `$i18n` como acceso a paquetes de idioma mediante índices de posición, actualizando el texto de la interfaz in situ al cambiar de idioma sin necesidad de recargar la página.

En desarrollo, las entradas se cargan bajo demanda por componente con soporte para actualización en caliente; los paquetes de publicación independiente cargan el idioma correspondiente bajo demanda por componente; la compilación completa del sitio fusiona por idioma en archivos con hash de contenido, con opción de subir a almacenamiento de objetos o escribir en un directorio local.

## Guía de desarrollo

- [Flujo de desarrollo de componentes](./dev.md): arquitectura de reutilización en cuatro capas, creación con andamiaje, redacción de lógica y flujo de aceptación
- [Estilos y diseño sin costuras](./styl.md): sistema base de `Lg`/`Bg`/`Btn`, prevención de conflictos de nombres de clases y especificación de vidrio líquido
- [Guía de redacción y depuración de demostraciones](./demo.md): vista previa sin backend, recarga en caliente y lista de verificación en navegador
- [Especificación de internacionalización en tiempo de compilación y documentación](./i18n.md): formato de entradas, macro `$i18n`, actualización reactiva de fuentes de datos dinámicas y traducción
- [Guía de depuración multiplataforma Lynx](./lynx.md): mapeo de primitivas entre ambas plataformas, compatibilidad automática de CSS, recarga en caliente SSE y vista previa en escritorio/dispositivo físico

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

# Inicia el flujo de compilación y depuración en tiempo real para Web + Lynx
webc dev Copy --lynx

# Abre simultáneamente la ventana de Lynxtron de escritorio y activa la recarga en caliente
webc dev Copy --desktop

# Compila y previsualiza localmente el sitio estático de demostración independiente
webc site --preview

# Paso 1: compilar un componente legible, con cero dependencias de npm, descargable en dist/dl
webc dl

# Paso 2: compilar desde dist/dl un paquete de doble capa (referencia por URL en línea y publicación en npm) en dist/pub
webc pub

# Descargar desde CDN o directorio local un componente y sus dependencias sin npm a src/ui (sin modificar package.json)
webc add Copy Toast -o src/ui

# Compilar los recursos de producción del sitio completo y los paquetes de idioma con hash de contenido
webc build --target all
```

También puede importar los

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Vista previa y depuración de Lynx

Al ejecutar `webc dev <nombre_del_componente> --lynx`, la terminal iniciará simultáneamente el servicio de desarrollo Web y el servicio de bundle Lynx:

- `http://127.0.0.1:3000` es la página de vista previa Web del componente; puede abrirse directamente en el navegador para comparar estilos e interacciones.
- `http://127.0.0.1:3001/main.lynx.bundle` es el artefacto binario exclusivo del motor de renderizado nativo de Lynx; si se accede desde un navegador estándar se descargará directamente el archivo, por lo que debe cargarse en el contenedor Lynx para previsualizar:
  - Lynxtron de escritorio (con soporte de actualización automática mediante el canal SSE `/_webc_reload`; entrada del host en [main.js](../../desktop/lynxtron/main.js)):
    - La primera vez, instale las dependencias del host de escritorio: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Luego simplemente ejecute `webc dev Copy --desktop` (o desde el repositorio, `bun dev Copy --desktop`) para abrir automáticamente la ventana de escritorio
    - Si el servicio `--lynx` ya está en ejecución, también puede iniciarlo manualmente y conectar: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer en teléfono o emulador: abra la dirección LAN que imprime la terminal `http://<IP_de_LAN>:3001/main.lynx.bundle` (en dispositivo físico no se puede usar `127.0.0.1`), o genere un código QR de la dirección LAN para escanear y previsualizar.
- Al compilar para el destino `lynx`, la cadena de herramientas carga adaptadores dinámicamente según el objetivo, expande automáticamente la abreviatura `inset` a posicionamiento en los cuatro lados y elimina las propiedades `-webkit-*`, atributos de mejora progresiva Web y selectores `:focus-within` / `::-webkit-*` no soportados por Lynx, logrando un empaquetado sin advertencias; los detalles están en [Guía de depuración multiplataforma Lynx](./lynx.md).

## Estructura de paquetes

- [@webc.site/cli](../../pkg/cli/): herramienta de línea de comandos que integra andamiaje, depuración, traducción, compilación en dos pasos, descarga cero de npm y empaquetado integral del sitio
- [@webc.site/compile](../../pkg/compile/): compilador de AST para `$i18n`, escáner de dependencias importadas y validador de compilación de paquetes de idioma `.nt`
- [@webc.site/i18n](../../pkg/i18n/): gestión de estado multilenguaje, bus global entre instancias, difusión entre pestañas y cargador de tiempo de ejecución para ambas plataformas
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin de [Rsbuild](https://rsbuild.dev/) que unifica las configuraciones de compilación de Web y [Lynx](https://lynxjs.org/), carga dinámica de adaptadores según el destino, procesador de compatibilidad CSS de Lynx y middleware del sitio de demostración
- [@webc.site/web](../../pkg/web/): primitivas de nodo del navegador basadas en `classList`, `<button>` nativo, `AbortController` y escucha pasiva; portapapeles y barra de desplazamiento virtual
- [@webc.site/lynx](../../pkg/lynx/): primitivas de nodo alineadas entre ambas plataformas basadas en Element PAPI de Lynx (con mapeo de clases de estado entre plataformas) y puente de doble hilo entre principal y de fondo

## Catálogo de componentes

- `ui/<nombre_del_módulo>/`: todos los módulos de primera clase que pueden citarse y descargarse de forma independiente se agrupan en [ui/](../../ui/):
  - Herramientas JS puras (nomenclatura en camelCase minúscula, p. ej. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): solo contienen `_.js` e `i18n/<idioma>/README.md`, sin `_.styl` ni `demo/`; puede consultar la instalación y documentación directamente en el sitio de demostración
  - Estilos base (`Lg`, `Bg`, `Btn`): `_.js` solo importa su propio `_.styl` y los estilos base de los que depende, sin depender de `@webc.site/web`
  - Componentes de interacción y tipografía (nomenclatura en PascalCase): incluyen `_.js`, `_.styl`, `i18n/<idioma>/README.md` y `demo/`, y exportan la interfaz de montaje como función pura `(dom, ...args) => unmount`
  - `i18n/<idioma>/_.nt`: entradas de clave-valor planas de un solo nivel, compatibles con interpolación de plantillas de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punto de entrada de vista previa independiente; se omite automáticamente al compilar paquetes de descarga independientes; los módulos JS puros no incluyen demostraciones
- `site/`: capa de ensamblaje del sitio de demostración de componentes (ver [site/](../../site/)); solo retiene enrutamiento, obtención de datos de `/ls` y `/doc` y esqueleto de páginas; toda la interacción y el estado se reutilizan desde `ui/`

## Componentes integrados

### Estilos base

- [Bg](../../ui/Bg/): fondo de lienzo de seda con luz suave sin costuras
- [Btn](../../ui/Btn/): sistema unificado de botones de vidrio líquido
- [Lg](../../ui/Lg/): material base de vidrio líquido y tokens de diseño

### Componentes de interacción

- [Back](../../ui/Back/): botón circular de retorno con efecto cristal esmerilado
- [Box](../../ui/Box/): cuadro de diálogo modal (con soporte para máscara, botón de cierre y cierre con Esc)
- [Card](../../ui/Card/): tarjetas y listas de cristal esmerilado sin costuras
- [Copy](../../ui/Copy/): componente de botón de icono para copiar con un clic (con burbuja de aviso y restablecimiento automático)
- [I18n](../../ui/I18n/): botón de cambio de idioma y ventana de selección con desplazamiento virtual
- [Nav](../../ui/Nav/): barra de navegación transparente, flotante y fija en la parte superior
- [Pop](../../ui/Pop/): componente ligero de burbuja flotante de vidrio para avisos
- [Scroll](../../ui/Scroll/): contenedor ligero de barra de desplazamiento virtual superpuesta para ambas plataformas
- [Search](../../ui/Search/): componente de búsqueda de panel de comandos global (con actualización sin recargar al cambiar de idioma)
- [Select](../../ui/Select/): selector desplegable de vidrio líquido (con actualización dinámica de opciones)
- [Tab](../../ui/Tab/): componente de pestañas (con esquinas cóncavas sin costuras y persistencia)
- [Toast](../../ui/Toast/): barra de mensaje apilada y ligera (con estados normal y de error)

### Tipografía de contenido

- [Code](../../ui/Code/): contenedor de visualización de código en claro con copia en un clic
- [H1](../../ui/H1/): encabezado de título centrado con degradado metálico
- [Md](../../ui/Md/): componente ligero y seguro de renderizado Markdown
- [O](../../ui/O/): subtítulo de sección con anillo azul circular

### Herramientas JS puras

- [key](../../ui/key/): detección del estado de entrada por teclado y activación de accesibilidad
- [outTap](../../ui/outTap/): escucha de clics fuera del elemento
- [route](../../ui/route/): enrutador de página única ligero basado en la History API
- [rx](../../ui/rx/): contenedor de valores reactivos minimalista y suscripción derivada
- [scrollHide](../../ui/scrollHide/): ocultar al hacer scroll hacia abajo y mostrar al hacerlo hacia arriba
- [store](../../ui/store/): lectura y escritura persistente local de pares clave-valor

## Pruebas y validación

Ejecutar `bun test` en la raíz del repositorio inicia el conjunto completo de pruebas, que cubre:

- Reescritura en tiempo de compilación de `$i18n`, escaneo de dependencias y validación de `.nt`
- Tiempo de ejecución sin cabeza de componentes para Web y Lynx (con cambio de idioma entre hilos y persistencia de clases de estado)
- Puerta de empaquetado sin advertencias de `main.lynx.bundle` para todos los componentes de `ui/`
- Compilación de distribución en dos pasos (`dl` -> `pub` -> `add`), flujo CLI y compilación del sitio estático de demostración independiente

## Configuración de traducción

Al ejecutar `webc tran` o al pasar `--tran` en el comando de construcción, se traducen las entradas `.nt` y la documentación mediante [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ejemplo de [i18n.nt](../../i18n.nt) en la raíz del repositorio:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: comodín para los directorios a escanear para traducción
- `from`: código del idioma de origen
- `to`: lista de códigos de idiomas de destino; si se omite, se traduce a todos los idiomas de destino incluidos en la herramienta

La documentación de interfaces de cada subpaquete y la lista completa de parámetros de línea de comandos está disponible en [Documentación CLI](../../pkg/cli/i18n/zh/README.md).
