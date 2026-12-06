# Proceso de desarrollo de componentes

Arquitectura de componentes reutilizables de cuatro capas para Web y Lynx, con un ciclo de desarrollo cerrado.

## 1. Capas y reutilización de código común

- Capa de primitivas de plataforma [pkg/](../../pkg/): almacena el mapeo de nodos multiplataforma, la reactividad y el compilador; no se escriben temas visuales ni lógica de negocio
- Capa de utilidades en JS puro (`ui/<name>/`, con nomenclatura camelCase, como [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/)): almacena comportamientos y lógicas de utilidad en JS puro reutilizables entre componentes; no incluye `_.styl` ni `demo/`, y puede participar como módulo de primera clase en `webc add`, importaciones de archivos únicos vía CDN y en la categoría «Utilidades en JS puro» del sitio de demostración (la página de detalles solo muestra el método de instalación y la documentación)
- Capa de componentes de estilo base (clase `style`, con nomenclatura PascalCase): por ejemplo, [Lg](../../ui/Lg/) (tokens de diseño y material de vidrio), [Bg](../../ui/Bg/) (fondo de lienzo sin costuras) y [Btn](../../ui/Btn/) (sistema unificado de botones); el archivo `_.js` solo importa su propio `_.styl` y los componentes base de los que depende
- Capa de componentes de interacción y contenido (clase `ui`, con nomenclatura PascalCase): reutiliza componentes de estilo base y módulos de utilidades en JS puro; exporta una interfaz de montaje basada en funciones puras y devuelve `unmount`
- Capa de ensamblaje del sitio de demostración [site/](../../site/): solo conserva el enrutamiento, la obtención de datos para `/ls` y `/doc`, y la estructura de dos columnas; todas las interacciones y utilidades genéricas se trasladan a `ui/`

## 2. Plantillas y planificación de directorios

- Antes de crear un componente nuevo, consulta los componentes existentes en [ui/](../../ui/) y el [índice de componentes](./README.md#componentes-integrados); prioriza la reutilización o ampliación de las capacidades base que ya estén disponibles.
- Ejecuta el comando para generar la estructura del directorio; el nombre del componente debe usar PascalCase:

```sh
bun new Alert
```

- Convenciones de estructura de directorio:
  - `ui/<Comp>/_.js`: punto de entrada principal del componente
  - `ui/<Comp>/_.styl`: estilo del componente
  - `ui/<Comp>/demo/`: punto de entrada independiente para la vista previa (se omite automáticamente al ejecutar `webc add`)
  - `ui/<Comp>/i18n/zh/_.nt`: entradas en chino (se crea cuando hay texto)
  - `ui/<Comp>/i18n/zh/README.md`: documentación explicativa en chino
  - `ui/<Comp>/svg/`: iconos SVG propios del componente (se crea según sea necesario)

## 3. Escrito de la lógica del componente (`ui/<Comp>/_.js`)

- Antes de desarrollar, lee las [normas de código JS](../../skill/js.md): funciones puras sin `class`, funciones flecha, agrupación de declaraciones `const`, variables de listas que terminan en `_li` y comentarios en inglés.
- Las primitivas para nodos y eventos se importan uniformemente desde `@webc.site/web`:
  - Contenedores y etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operaciones y vinculaciones: `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- No se permite llamar directamente a `document.createElement`; al limpiar o reemplazar subnodos de listas dinámicas, usa `$rm` en lugar de `.textContent = ''`, para garantizar un comportamiento coherente en Web, Lynx y entornos de prueba sin interfaz gráfica.
- La interfaz de datos está desacoplada del backend; la obtención de datos y los callbacks de estado se pasan mediante parámetros. Los componentes que acepten listas u opciones externas deben admitir un cargador `(lang) => ...` o proporcionar manejadores `setList`/`setOpts` para actualizarlos, de modo que los cambios se sincronicen sin recargar al cambiar de idioma (consulta las [normas de internacionalización y documentación](./i18n.md) para más detalles).
- Las dependencias entre componentes se importan directamente mediante rutas relativas (por ejemplo, `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) y `webc add` resolverán y transmitirán automáticamente las dependencias.

## 4. Escrito de estilos e iconos (`ui/<Comp>/_.styl`)

- Sigue las [normas de estilo y diseño sin costuras](./styl.md), reutiliza prioritariamente los tokens de variables de `Lg` y los nombres de clase de `Btn`, y prohíbe los `@import` entre componentes.

## 5. Escrito de demostraciones independientes y documentación

- Para las normas de demostración, consulta la [guía de demostración y depuración](./demo.md); para las de entradas y README, consulta las [normas de internacionalización y documentación](./i18n.md).

## 6. Pruebas y aceptación visual

1. Añade pruebas unitarias para el nuevo componente en [ui.components.test.js](../../test/ui.components.test.js); si se añaden o eliminan archivos en el directorio `ui/` o cambian las dependencias entre componentes, actualiza también [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) y [cli.test.js](../../test/cli.test.js).
2. Ejecuta `bun test` para verificar el comportamiento del componente, la construcción en dos pasos (`dl` -> `pub`), la instalación de dependencias con `add` y la construcción del sitio de demostración.
3. Ejecuta `bun dev <Comp>` y `bun dev`, y abre `http://127.0.0.1:3000` en el navegador para comprobar las versiones de escritorio (`1280x800`) y móvil (`390x844`); si necesitas verificar Lynx, sigue la [guía de depuración multiplataforma para Lynx](./lynx.md).

## 7. Revisión y traducción a otros idiomas

- Revisa el código duplicado y los conflictos de nombres de clase comparándolos con las [normas de código JS](../../skill/js.md) y las [normas de estilo y diseño sin costuras](./styl.md).
- Una vez confirmados la documentación y las entradas en chino, ejecuta `bun run tran` para generar simultáneamente las versiones en los demás idiomas.
