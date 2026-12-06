# Guía de escritura y depuración de demos

Cada componente cuenta con una vista previa autocontenida e independiente en `ui/<Comp>/demo/`, sin depender de la cadena previa del backend, lo que facilita la depuración autónoma y la aceptación automatizada en el navegador.

## 1. Normas de escritura de demos (`ui/<Comp>/demo/`)

- El archivo de entrada `demo/_.js` exporta la función pura `(dom) => unmount`, que limpia el componente y las suscripciones a eventos al desmontar.
- Los estilos de maquetación de la demo se escriben en `demo/_.styl`; está prohibido incorporar los márgenes, fondos o bordes destinados a la presentación en el `_.styl` propio del componente.
- Está prohibido escribir `@import '../_.styl'` en `demo/_.styl` ni realizar `@import` entre componentes; el componente a demostrar y sus dependencias se importan mediante `import` de JS.
- Muestre estados clave e interacciones típicas con datos simulados, evitando elementos repetidos o redundantes:
  - No repita en la demo el nombre del componente, descripciones extensas ni el botón de conmutación de idioma «chino / English»
  - La barra superior de la demo ya integra [I18n](../../ui/I18n/); al depurar un único componente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) montará automáticamente el conmutador de idioma global en la esquina superior derecha.
  - Los componentes de ventana modal (como [Box](../../ui/Box/)) se activan al hacer clic en un botón; no deben mostrarse automáticamente al montar ni cubrir toda la página.

## 2. Comandos de depuración local

- Inicie la vista previa del sitio demo de toda la biblioteca:

```sh
bun dev
```

- Inicie la vista previa aislada de un componente (con soporte para HMR y actualización en caliente de términos):

```sh
bun dev Copy
```

- Acceda desde el navegador a `http://127.0.0.1:3000` (use `127.0.0.1` en lugar de `localhost`).
- Tras añadir o eliminar directorios de componentes bajo `ui/`, reinicie `bun dev` para que la caché de índice de directorios vuelva a escanear todos los componentes.

## 3. Lista de aceptación en el navegador

- Compruebe que en la consola y en las peticiones de red no haya errores 4xx/5xx ni excepciones de script.
- Tanto en escritorio (`1280x800`) como en móvil (`390x844`) no debe haber barras de desplazamiento horizontal ni desbordamiento.
- Las pestañas, los desplegables, la apertura de ventanas modales y el cierre con Esc o la máscara, la retroalimentación al copiar, el filtrado por búsqueda y la navegación por teclado deben poder activarse correctamente.
- Las listas de tarjetas, los campos de entrada, los bloques de código y los botones de icono deben tener los bordes alineados, sin que el texto se comprima ni se parta a otra línea.
