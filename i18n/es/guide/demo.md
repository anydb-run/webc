# Guía de creación y depuración de demos

Cada componente incluye una vista previa autónoma en `ui/<Comp>/demo/`, sin dependencia de cadenas de backend y con adaptación multilenguaje, para facilitar la depuración independiente y la aceptación automatizada en el navegador.

## 1. Normas de creación de demos (`ui/<Comp>/demo/`)

- El archivo de entrada `demo/_.js` exporta la función pura `(dom) => unmount`; al desmontar, se emplea `$unRoot(wrap, [...])` para limpiar el componente, la suscripción de `i18n` y los nodos del DOM.
- Las cadenas de los demos se escriben en `demo/i18n/zh/_.nt` y se actualizan in situ mediante `$i18n` (prohibido codificar en rígido cadenas de lenguaje natural; tampoco se permite reutilizar cruzadamente el `_.nt` del propio componente cuando no existe `demo/i18n/`).
- Para la maquetación de contenedores genéricos, priorizar la reutilización de [ui/_demo](../../../ui/_demo/_.js) (p. ej. `DemoRow`, `DemoCol`, `DemoMsg`); los estilos exclusivos del demo se escriben en `demo/_.styl`, y queda prohibido trasladar espaciados, fondos o bordes de uso meramente presentacional al `_.styl` del propio componente.
- Prohibido escribir `@import '../_.styl'` o un `@import` entre componentes en `demo/_.styl`; el componente a demostrar y sus dependencias se importan mediante `import` de JS.
- Usar datos simulados para mostrar los estados clave y las interacciones típicas, evitando elementos redundantes o repetidos:
  - No repetir en el demo el nombre del componente, textos descriptivos extensos ni el botón de conmutación de idioma «chino / inglés»
  - La barra superior del sitio de demostración ya integra [I18n](../../../ui/I18n/); al depurar un componente en aislamiento con `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) monta automáticamente el conmutador global de idioma en la esquina superior derecha.
  - Los componentes de tipo modal (p. ej. [Box](../../../ui/Box/)) se activan al hacer clic en un botón; no deben abrirse automáticamente al montar y cubrir toda la página.

## 2. Comandos de depuración local

- Iniciar la vista previa del sitio de demostración de toda la librería (al añadir o modificar componentes y entradas de `ui/`, el índice se reconstruye y la actualización en caliente se activa automáticamente):

```sh
bun dev
```

- Iniciar la vista previa aislada de un componente (con soporte para HMR y actualización en caliente de entradas):

```sh
bun dev Copy
```

- Acceder desde el navegador de forma uniforme a `http://127.0.0.1:3000` (usar `127.0.0.1` y no `localhost`).

## 3. Lista de verificación de aceptación en el navegador

- Verificar que la consola y las peticiones de red no presenten errores 4xx/5xx ni excepciones de script.
- No debe haber desbordamiento de la barra de desplazamiento horizontal ni en escritorio (`1280x800`) ni en móvil (`390x844`).
- Al conmutar entre idiomas (p. ej. zh / en / ja / árabe RTL), los títulos de los demos, los botones y los textos de estado deben actualizarse in situ de forma sincronizada.
- Pestañas, selectores desplegables, apertura de modales y cierre con Esc o superficie oscura, retroalimentación de copiado, filtrado por búsqueda y navegación por teclado deben activarse correctamente.
- Las listas de tarjetas, los campos de entrada, los bloques de código y los botones de icono deben tener sus bordes alineados, sin texto comprimido ni saltos de línea forzosos.
