# Guía de depuración multiplataforma y compilación de escritorio de Lynx

Este repositorio emplea Lynx Direct Element PAPI sin React junto con un enfoque de doble hilo (MTS / BTS), de modo que el mismo `ui/<Comp>/_.js` genere simultáneamente la versión Web y `main.lynx.bundle`.

## 1. Principio de ejecución dual Web / Lynx

- Mapeo de primitivas de renderizado (véase [pkg/lynx/](../../pkg/lynx/)):
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`; `$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` mantiene en `WeakMap` los nodos internos `__CreateText` + `__CreateRawText` y agrupa las microtareas `__FlushElementTree`
  - `$on(el, evt, fn)` multiplexa `__AddEvent` basado en `WeakMap`, evitando que un mismo evento sobreescriba los callbacks históricos
- Límites de estilos (`_.styl`):
  - Priorizar selectores de clase básicos (`.Root`, `.Root > .Child`, `.Root.Active`)
  - Prohibido agrupar en la misma lista de selectores por coma clases de estado/activación de Lynx (p. ej. `.Pop.A`, `.Open`, `.Hide`) con pseudoclases exclusivas de Web (`:hover`, `:focus-within`), para evitar que el codificador de plantillas de Lynx descarte el grupo completo de reglas
  - La interacción y el diseño de distribución de los elementos principales no deben depender de selectores por nombre de etiqueta, `:has()`, `::backdrop`, `::-webkit-scrollbar` ni otras características exclusivas de Web

## 2. Depuración en desarrollo y puente de recarga en caliente

- Iniciar depuración dual Web + Lynx de un único componente:

```sh
bun dev Copy --lynx
```

- La terminal mostrará las direcciones de bundle locales y de LAN para que Lynx Explorer en un dispositivo real pueda escanear el código QR o ingresar la URL y previsualizar:
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- Canal de recarga automática `/_webc_reload`:
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) expone en el servicio de desarrollo de Lynx el punto de finalización SSE `/_webc_reload`
  - Tras una recompilación incremental sin errores, emite `data: reload`; [main.js](../../desktop/lynxtron/main.js) se suscribe automáticamente y recarga la página cuando se establece `WEBC_LYNX_URL`

## 3. Sistema de pruebas de cuatro capas y regresión en modo sin cabeza

- Capa 1 (tiempo de ejecución sin cabeza del PAPI de Lynx para todos los componentes): [lynx.components.test.js](../../test/lynx.components.test.js) mapea `@webc.site/lynx` en un entorno donde `document`, `window` y `localStorage` están deshabilitados, cubriendo el montaje, la propagación de eventos, el cambio de lenguaje entre hilos MTS/BTS y la limpieza al desmontar de cada componente multiplataforma.
- Capa 2 (bundle completo de Lynx y verificación de selectores): [lynx.components.test.js](../../test/lynx.components.test.js) compila `main.lynx.bundle` para todos los componentes y verifica las advertencias de compilación, impidiendo que selectores de estado funcional como `.A`, `.Open`, `.Hide`, `.Out`, `.Done` sean eliminados por el codificador de plantillas.
- Capa 3 (renderizado y capturas de pantalla en Lynxtron de escritorio): establecer `WEBC_LYNX_URL` en `desktop/lynxtron/` para iniciar; combinado con `WEBC_SHOT=<path>` y `WEBC_SHOT_MS`, permite realizar una captura automática tras el renderizado del primer cuadro y terminar, facilitando la regresión visual con el motor nativo de escritorio.
- Capa 4 (Lynx Explorer en dispositivo real): utilizar `bun dev <Comp> --lynx` y `bun run build -- --target all` para validar gestos, desplazamiento nativo e interacción con el portapapeles del sistema en el dispositivo físico.
