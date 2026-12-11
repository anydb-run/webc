# Proceso de desarrollo de componentes

Arquitectura de cuatro capas de componentes reutilizables y ciclo cerrado de desarrollo.

## 1. Capas y reutilización de código común

- Capa de primitivas de la plataforma [pkg/](../../pkg/): contiene primitivas DOM, reactividad, compilador y herramientas de construcción; no incluye temas visuales ni lógica de negocio
- Capa de herramientas puras en JS (`ui/<name>/`, con nomenclatura camelCase, como [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): almacena comportamientos y lógica de herramientas puras en JS reutilizables entre componentes; no incluye `_.styl` ni `demo/`, y puede participar como módulo de primera clase en `webc add`, en importaciones de un solo archivo vía CDN y en la categoría «Herramientas puras en JS» del sitio de demostración
- Capa de componentes de estilo base (clase `style`, nomenclatura en PascalCase): como [Lg](../../ui/Lg/) (tokens de diseño y material de vidrio), [Bg](../../ui/Bg/) (fondo de lienzo sin costuras), [Btn](../../ui/Btn/) (sistema unificado de botones), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` no contiene ninguna exportación de JS, solo realiza importaciones con efectos secundarios de su propio `_.styl` y de los componentes de estilo base
- Capa de componentes de interacción y contenido (clases `ui`, con nomenclatura PascalCase): reutiliza componentes de estilos básicos y módulos de herramientas puras en JS; exporta interfaces de montaje en forma de funciones puras y devuelve manejadores de desmontaje o colecciones de control (en tuplas de varios manejadores, `unmount` va al final; con 4 o más elementos, devuelve un objeto con nombres)
- Capa de ensamblaje del sitio de demostración [site/](../../site/): conserva la configuración de páginas [site.nt](../../site/site.nt), la estructura Pug y los scripts de entrada; toda la interacción genérica, las primitivas y la disposición se desplazan a `ui/` o `pkg/`
- Disposición compartida para demostraciones [ui/_demo/](../../ui/_demo/): el directorio con prefijo `_` se usa exclusivamente para que los `demo/` de los componentes reutilicen estilos de disposición comunes (como `.DemoRow`, `.DemoCol`, `.DemoMsg`); el flujo de compilación y distribución ignora automáticamente los directorios con prefijo de guion bajo

## 2. Plantillas y planificación de directorios

- Antes de crear un componente nuevo, consulta los componentes existentes en [ui/](../../ui/) y el [índice de componentes](./README.md#componentes-integrados); prioriza la reutilización o ampliación de las capacidades base que ya estén disponibles.
- Ejecuta el comando para generar la estructura del directorio; el nombre del componente debe usar PascalCase:

```sh
bun new Alert
```

- Convenciones de estructura de directorio:
  - `ui/<Comp>/_.js`: punto de entrada principal del componente
  - `ui/<Comp>/_.styl`: estilo del componente
  - `ui/<Comp>/demo/`: punto de entrada independiente para previsualización y entradas de demostración en `demo/i18n/zh/_.nt` (`dl`/`pub` y `add` se ignoran automáticamente)
  - `ui/<Comp>/i18n/zh/_.nt`: entradas en chino del componente (solo se incluye el texto utilizado por el propio componente)
  - `ui/<Comp>/i18n/zh/README.md`: documentación en chino del componente
  - `ui/<Comp>/svg/`: iconos SVG propios del componente (se crea según sea necesario)

## 3. Escrito de la lógica del componente (`ui/<Comp>/_.js`)

- Antes de desarrollar, lee las [normas de código JS](../../skill/js.md): funciones puras sin `class`, funciones flecha, agrupación de declaraciones `const`, variables de listas que terminan en `_li` y comentarios en inglés.
- Los nodos, las consultas y la limpieza se importan de forma unificada como primitivas desde [dom](../../ui/dom/) (`../dom/_.js`):
  - Contenedores y etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operaciones y consultas: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos y desmontaje: `$on`, `$esc`, `$root`, `$un` (agrega varias funciones de desmontaje y garantiza una limpieza idempotente)
- Queda prohibido llamar directamente a `document.createElement`; al limpiar o reemplazar subnodos de listas dinámicas, utilice `$rm` o `$clear`, no dependa de `.textContent = ''`, para garantizar un comportamiento coherente tanto en navegadores como en entornos de prueba headless.
- Las interfaces de datos se desacoplan del backend; la obtención de datos y los callbacks de estado se pasan como parámetros. Los componentes que acepten listas o etiquetas externas deben admitir un cargador `(lang) => ...` o proporcionar manejadores de actualización in situ como `setList`/`setLabels`/`setTitle`, de modo que el cambio de idioma actualice los datos sin recargar y conserve el estado de interacción del usuario (véase [Especificaciones de internacionalización y documentación](./i18n.md)).
- Las dependencias entre componentes se importan directamente mediante rutas relativas (por ejemplo, `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) y `webc add` resolverán y transmitirán automáticamente las dependencias.

## 4. Escrito de estilos e iconos (`ui/<Comp>/_.styl`)

- Siga las [Especificaciones de diseño de estilos e integración continua](./styl.md): priorice la reutilización de tokens de variables `Lg` y de las clases `Btn`/`Badge`, y prohíba los `@import` entre componentes.

## 5. Escrito de demostraciones independientes y documentación

- Para las normas de demostración, consulta la [guía de demostración y depuración](./demo.md); para las de entradas y README, consulta las [normas de internacionalización y documentación](./i18n.md).

## 6. Pruebas y aceptación visual

1. Añade pruebas unitarias para el nuevo componente en [ui.components.test.js](../../test/ui.components.test.js); si se añaden o eliminan archivos en el directorio `ui/` o cambian las dependencias entre componentes, actualiza también [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) y [cli.test.js](../../test/cli.test.js).
2. Ejecuta `bun test` para verificar el comportamiento del componente, la construcción en dos pasos (`dl` -> `pub`), la instalación de dependencias con `add` y la construcción del sitio de demostración.
3. Ejecute `bun dev <Comp>` y `bun dev`; abra `http://127.0.0.1:3000` en el navegador y verifique el modo escritorio (`1280x800`) y el modo móvil (`390x844`).

## 7. Revisión y traducción a otros idiomas

- Revisa el código duplicado y los conflictos de nombres de clase comparándolos con las [normas de código JS](../../skill/js.md) y las [normas de estilo y diseño sin costuras](./styl.md).
- Una vez confirmados la documentación y las entradas en chino, ejecuta `bun run tran` para generar simultáneamente las versiones en los demás idiomas.
