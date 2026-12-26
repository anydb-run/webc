# Guía de escritura y depuración de demos

Cada componente incluye una vista previa autónoma en `ui/<Comp>/demo/`, sin dependencias de backend ni cadena previa y con adaptación multilingüe, para facilitar la depuración independiente y la aceptación mediante automatización de navegador.

## 1. Normas de escritura de demos (`ui/<Comp>/demo/`)

- El archivo de entrada `demo/_.js` exporta una función pura `(dom) => unmount` que, al desmontar, utiliza `$unRoot(wrap, [...])` para limpiar los componentes, las suscripciones de `i18n` y los nodos del DOM.
- Las cadenas de demostración se escriben en `demo/i18n/zh/_.nt` y se actualizan in situ mediante `$i18n` (prohibido codificar de forma estática cadenas de lenguaje natural, ni reutilizar el `_.nt` del propio componente cuando no exista `demo/i18n/`).
- Para la maquetación de contenedores genéricos, priorice reutilizar [ui/_demo](../../ui/_demo/_.js) (p. ej. `DemoRow`, `DemoCol`, `DemoMsg`); los estilos exclusivos de la demostración del componente van en `demo/_.styl`; está prohibido trasladar al `_.styl` propio del componente espaciados, fondos o marcos destinados solo a la presentación.
- Está prohibido escribir `@import '../_.styl'` en `demo/_.styl` ni realizar `@import` entre componentes; el componente a demostrar y sus dependencias se importan mediante `import` de JS.
- Muestre estados clave e interacciones típicas con datos simulados, evitando elementos repetidos o redundantes:
  - No repita en la demo el nombre del componente, descripciones extensas ni el botón de conmutación de idioma «chino / English»
  - La barra superior de la demo ya integra [I18n](../../ui/I18n/); al depurar un único componente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) montará automáticamente el conmutador de idioma global en la esquina superior derecha.
  - Los componentes de ventana modal (como [Box](../../ui/Box/)) se activan al hacer clic en un botón; no deben mostrarse automáticamente al montar ni cubrir toda la página.

## 2. Comandos de depuración local

- Iniciar la vista previa del sitio de demostración de toda la biblioteca (al añadir o modificar componentes y entradas de `ui/`, se reconstruye automáticamente el índice y se aplica recarga en caliente):

```sh
bun dev
```

- Inicie la vista previa aislada de un componente (con soporte para HMR y actualización en caliente de términos):

```sh
bun dev Copy
```

- Acceda desde el navegador a `http://127.0.0.1:3000` (use `127.0.0.1` en lugar de `localhost`).

## 3. Lista de aceptación en el navegador

- Compruebe que en la consola y en las peticiones de red no haya errores 4xx/5xx ni excepciones de script.
- Tanto en escritorio (`1280x800`) como en móvil (`390x844`) no debe haber barras de desplazamiento horizontal ni desbordamiento.
- Al cambiar entre idiomas (p. ej. chino / inglés / japonés / árabe RTL), los títulos de demostración, botones y textos de estado se actualizan in situ de forma síncrona.
- Las pestañas, los desplegables, la apertura de ventanas modales y el cierre con Esc o la máscara, la retroalimentación al copiar, el filtrado por búsqueda y la navegación por teclado deben poder activarse correctamente.
- Las listas de tarjetas, los campos de entrada, los bloques de código y los botones de icono deben tener los bordes alineados, sin que el texto se comprima ni se parta a otra línea.
