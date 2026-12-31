# WebC · Framework de componentes web

Sistema minimalista de componentes web funcionales sin framework y cadena de herramientas para sitios estáticos multilingües.

Cada módulo se almacena en un directorio independiente con código fuente, estilos, entradas multilingües y punto de vista previa; puede construirse como artefacto ESM nativo con cero dependencias de npm, descargable y modificable directamente o importable mediante una dirección en línea.

El compilador utiliza [Yuku](https://www.npmjs.com/package/yuku) para identificar y reescribir las llamadas a `$i18n`. En desarrollo, la búsqueda de términos se realiza por nombre de tecla; en publicación, por índice. Al cambiar de idioma, el texto de la interfaz se actualiza in situ.

## Inicio rápido

Instala la herramienta de línea de comandos global (requiere instalar previamente [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializa un sitio, crea componentes, vista previa local, importa componentes públicos bajo demanda y construye sitios estáticos:

```sh
# Inicializa un nuevo sitio en el directorio de trabajo (clona/actualiza en paralelo webc y skill y crea enlaces simbólicos automáticamente)
webc init my-site

# Crear el andamiaje de un nuevo componente
webc new Alert

# Arranca el sitio de demostración o la vista previa de un solo componente (accede a http://127.0.0.1:3000)
webc dev
webc dev Copy

# Descarga los componentes públicos y sus dependencias a ext/webc (sin modificar package.json)
webc add Copy Toast

# Construcción en dos pasos de paquetes de componentes independientes (dist/dl permite descargar el código fuente, dist/pub para importación en línea y paquete npm)
webc dl
webc pub

# Construye y previsualiza el sitio estático
webc site --preview
```

También puedes importar directamente los artefactos de la segunda etapa de construcción en el navegador o en el código de front-end (los componentes puramente de estilos se importan solo por sus efectos secundarios):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Al desarrollar dentro del repositorio de código fuente de WebC:

```sh
bun i
bun dev
bun test
```

## Navegación de la documentación

Primeros pasos:

- [Crear y desarrollar un sitio](./start/init.md): instalación de herramientas, inicialización del sitio, responsabilidades de los directorios y comandos de desarrollo local
- [Configuración del sitio y organización de la documentación](./start/site.md): rutas de `site.nt`, agrupación de `index.nt` y `name.md` y sobrescritura de plantillas
- [Reutilización de componentes y gestión de enlaces simbólicos](./start/add.md): reutilización de componentes públicos y dependencias transitivas mediante enlaces simbólicos con `webc add`

Desarrollo de componentes:

- [Proceso de desarrollo de componentes](./guide/dev.md): arquitectura de reutilización en cuatro capas, creación con andamiaje, escritura de lógica y flujo de aceptación
- [Estilos y diseño sin costuras](./guide/styl.md): sistema base de `Lg`/`Bg`/`Btn`, prevención de conflictos de nombres de clase y especificación de vidrio líquido
- [Guía para escribir y depurar demostraciones](./guide/demo.md): vista previa sin backend, multilingüe bajo demanda, actualización en caliente y lista de aceptación del navegador
- [Internacionalización en tiempo de compilación y especificación de documentación](./guide/i18n.md): formato de entradas, macro `$i18n`, actualización de fuentes de datos dinámicas y traducción automática con `webc tran`
- [Página de componentes](../../ui/): explora todos los módulos publicados y las demostraciones interactivas en tiempo real

Construcción y colaboración:

- [Distribución en dos pasos e importación en línea de componentes](./ship/pack.md): `webc dl`, `webc pub`, importación por URL en línea y compilación independiente de entradas
- [Construcción y despliegue de sitios estáticos](./ship/deploy.md): tres modos `page`, `s3` y `app`, generación de índice y control de verificación previo al envío
- [Colaboración con inteligencia artificial y especificación de Skill](./ship/skill.md): conexión automática de `webc.skill`, lista de especificaciones y ciclo de colaboración

## Estructura de paquetes y directorios

- [@webc.site/3d](../../pkg/3d/): compactador de shaders WGSL, cargador de Rspack y herramienta de validación de WebGPU; consulta la [documentación de herramientas 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): andamiaje, depuración, traducción, distribución en dos pasos, descarga de componentes y creación de sitios en línea de comandos; consulta la [documentación de línea de comandos](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): compilador de árbol sintáctico para `$i18n`, escáner de dependencias y validador de paquetes lingüísticos `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilador de plantillas isomorfas de Pug, genera HTML del lado del servidor y módulos de DOM incremental del lado del navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin de [Rsbuild](https://rsbuild.dev/) que integra validación de Stylus, generador de arranque y conversión de compilación de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sitios estáticos y distribución de paquetes multilingües basado en Pug y Markdown; consulta la [interfaz de construcción de sitios](../../pkg/site/i18n/zh/README.md)

Responsabilidades de los directorios:

- `ui/<nombre-del-módulo>/`: todos los módulos de primer nivel que pueden citarse y descargarse de forma independiente, divididos en herramientas puras de JS (nomenclatura camelCase minúscula), estilos base (entrada de efectos secundarios de estilo puro en PascalCase) y componentes interactivos/tipográficos/tridimensionales (PascalCase, con `demo/` e `i18n/<idioma>/`). Ver la [lista completa en la página de componentes](../../ui/).
- `site/`: capa de ensamblaje del sitio de demostración, que monta la estructura general y las islas interactivas de todo el sitio a partir de [site.nt](../../site/site.nt) y plantillas de Pug.

## Especificación de Skill para inteligencia artificial

El repositorio de especificaciones compartidas `webc.skill` recoge reglas refinadas orientadas a agentes de programación. Ejecutar `webc init my-site` o ejecutar `bun i` en un sitio descendente (lo que dispara `webc hook install`) clona o actualiza de forma concurrente los directorios padres `../webc` y `../skill` y crea automáticamente enlaces simbólicos relativos. La lista completa de especificaciones y el flujo de colaboración se encuentran en [Colaboración con IA y especificaciones de Skill](./ship/skill.md). Antes de comenzar el desarrollo, ejecute [`./misc/compList.js`](../../misc/compList.js) en el directorio raíz de WebC para ver los componentes existentes.

## Pruebas y validación

Ejecuta `bun test` y `bun run check` en la raíz del repositorio, lo que cubre la reescritura de `$i18n` en tiempo de compilación, el aislamiento de límites de dependencias, el tiempo de ejecución de componentes sin interfaz, los analizadores de Markdown/MathML, la construcción de distribución en dos pasos y la construcción de sitios estáticos. Consulta la [especificación de internacionalización en tiempo de compilación y documentación](./guide/i18n.md), [construcción y despliegue de sitios estáticos](./ship/deploy.md) y la [documentación de línea de comandos](../../pkg/cli/i18n/zh/README.md) para el uso de traducción y despliegue.
