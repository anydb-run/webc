# Proceso de desarrollo de componentes

Arquitectura de componentes reutilizables de cuatro capas y ciclo cerrado de desarrollo.

## 1. Capas y reutilización de código común

- Capa de primitivas de la plataforma [pkg/](../../../pkg/): almacena el compilador, las primitivas de tiempo de ejecución y las herramientas de construcción; no contiene temas visuales ni lógica de negocio
- Capa de utilidades en JS puro (`ui/<name>/`, con nomenclatura camelCase, como [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): almacena comportamientos y lógicas de utilidad en JS puro reutilizables entre componentes; no contiene `_.styl` ni `demo/`, y puede participar como módulo de primera clase en `webc add` o mediante importación de un solo archivo por CDN. En el sitio de demostración, se clasifica según su uso en categorías como «Scripts puros» o «Solicitudes y enrutamiento»
- Capa de componentes de estilo base (clase `style`, con nomenclatura PascalCase): por ejemplo, [Lg](../../../ui/Lg/) (tokens de diseño y material de vidrio), [Bg](../../../ui/Bg/) (fondo de lienzo sin costuras), [Btn](../../../ui/Btn/) (sistema unificado de botones), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); el archivo `_.js` no exporta ningún JS, sino que solo importa como efecto secundario su propio `_.styl` y los componentes de estilo base
- Capa de componentes de interacción y contenido (clase `ui`, con nomenclatura PascalCase): reutiliza componentes de estilo base y módulos de utilidades en JS puro; exporta interfaces de funciones puras para su montaje y devuelve un manejador de desmontaje o un conjunto de control (cuando hay varios manejadores, `unmount` se coloca al final; si hay cuatro o más elementos, devuelve un objeto con nombres)
- Capa de ensamblaje del sitio de demostración [site/](../../../site/): conserva la configuración de páginas [site.nt](../../../site/site.nt), la estructura Pug y los scripts de entrada; toda la interacción genérica, las primitivas y la maquetación se trasladan a `ui/` o `pkg/`
- Maquetación compartida para demostraciones [ui/_demo/](../../../ui/_demo/): los directorios con prefijo `_` se utilizan para reutilizar funciones de generación de datos de ejemplo y estilos de maquetación comunes en `demo/` de los componentes (como `.DemoRow`, `.DemoCol` y `.DemoMsg`); el proceso de compilación y distribución ignora automáticamente los directorios con prefijo de guion bajo

## 2. Plantillas y planificación del directorio

- Antes de crear algo nuevo, consulta los componentes existentes en [ui/](../../../ui/) y la [Guía rápida de componentes](../../../skill/ls.md); prioriza la reutilización o ampliación de las capacidades base que ya estén disponibles.
- La plantilla actualiza automáticamente [los grupos de componentes](../../../site/compGroup.js). Las utilidades camelCase se incluyen en `cat_js`, y los componentes PascalCase en `cat_ui`; también puedes especificar un grupo existente con `--cat`. Ejecuta `bun new motionCurve` en el directorio raíz del repositorio para crear un componente de script puro camelCase. La plantilla solo genera `_.js` y `i18n/zh/README.md`. Sustituye las funciones de ejemplo y comprueba tanto la importación independiente como el uso real. Puedes tomar como referencia [ease](../../../ui/ease/) y [textSegment](../../../ui/textSegment/).
- Los componentes con estilos y demostraciones deben usar nomenclatura PascalCase. Ejecuta el siguiente comando para generar el directorio completo.

```sh
bun new Alert
```

- Convenciones de la estructura de directorios:
  - `ui/<Comp>/_.js`: punto de entrada principal del componente
  - `ui/<Comp>/_.styl`: estilos del componente
  - `ui/<Comp>/demo/`: punto de entrada para la vista previa independiente y entradas de demostración en `demo/i18n/zh/_.nt` (ignoradas automáticamente por `dl`/`pub` y `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: entradas en chino del componente (solo contiene el texto utilizado por el propio componente)
  - `ui/<Comp>/i18n/zh/README.md`: documentación en chino del componente
  - `ui/<Comp>/svg/`: iconos SVG de uso exclusivo del componente (crearlos según sea necesario)

## 3. Escritura de la lógica del componente (`ui/<Comp>/_.js`)

- Antes de desarrollar, lee las [Normas de código JS](../../../skill/js.md) (funciones puras sin `class`, funciones flecha, agrupar declaraciones `const`, variables de lista que terminen en `_li` y comentarios en inglés).
- Importa siempre las primitivas para nodos, consultas y limpieza desde [dom](../../../ui/dom/) (`../dom/_.js`):
  - Contenedores y etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operaciones y consultas: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos y desmontaje: `$on`, `$esc`, `$root`, `$un` (agrega varias funciones de desmontaje y garantiza una limpieza idempotente), `$unPush` (recopila únicamente los manejadores de desmontaje de tipo función)
- No llames directamente a `document.createElement`. Al limpiar o reemplazar subnodos de listas dinámicas, usa `$rm` o `$clear`; no dependas de `.textContent = ''`, para garantizar un comportamiento coherente tanto en el navegador como en entornos de prueba headless.
- Los componentes no deben realizar solicitudes de negocio directamente. Las interfaces necesarias se pasan por posición a `init(load, submit)`; los callbacks de una misma funcionalidad opcional se pasan de una vez por posición a `setXxx(a, b, c)`, registrando y desregistrando el conjunto completo. La demostración proporciona datos locales; el sitio real debe inyectar sus propios callbacks de solicitud. Consulta la [Guía de desarrollo de componentes](../../../skill/webc.md) para ver un ejemplo completo.
- Los componentes que acepten listas o etiquetas externas deben admitir un cargador `(lang) => ...` o proporcionar un controlador de actualización in situ como `init(title, item_li)`. El estado independiente se actualiza mediante `setActive`, garantizando que el cambio de idioma se sincronice sin recargar y conserve el estado de interacción del usuario (consulte [Especificaciones de internacionalización y documentación](./i18n.md) para más detalles).
- Las dependencias entre componentes se importan directamente mediante rutas relativas (por ejemplo, `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) y `webc add` resolverán y transferirán automáticamente las dependencias transitivas.

## 4. Escribir estilos e iconos (`ui/<Comp>/_.styl`)

- Siga las [Especificaciones de estilo y diseño sin interrupciones](./styl.md), reutilizando prioritariamente los tokens de variable `Lg` y las clases `Btn`/`Badge`. Queda prohibido el uso de `@import` entre componentes.

## 5. Escribir demostraciones independientes y documentación

- Consulte la [Guía de demostración y depuración](./demo.md) para las especificaciones de las demostraciones, y las [Especificaciones de internacionalización y documentación](./i18n.md) para las de las entradas y el README.

## 6. Pruebas y aceptación visual

1. Añada pruebas unitarias para el nuevo componente en [ui.component.test.js](../../../test/ui.component.test.js). Cuando se añadan o eliminen archivos en el directorio `ui/` o cambien las dependencias entre componentes, actualice simultáneamente [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) y [cli.test.js](../../../test/cli.test.js).
2. Ejecute `bun test` para verificar el comportamiento del componente, la construcción en dos pasos (`dl` -> `pub`), la instalación de dependencias con `add` y la construcción del sitio de demostración.
3. Ejecute `bun dev <Comp>` y `bun dev`, y abra `http://127.0.0.1:3000` en el navegador para comprobar las versiones de escritorio (`1280x800`) y móvil (`390x844`).

## 7. Revisión y traducción a varios idiomas

- Revise el código duplicado y los conflictos de nombres de clases comparándolos con las [Especificaciones de código JS](../../../skill/js.md) y las [Especificaciones de estilo y diseño sin interrupciones](./styl.md).
- Una vez confirmada la versión final de la documentación y las entradas en chino, ejecute `bun run tran` para generar simultáneamente las versiones en los demás idiomas.
