# Adaptación automática del tamaño de fuente

Mediante la medición con lienzo fuera de pantalla y el ajuste de líneas mediante programación dinámica, se calcula automáticamente el tamaño de fuente más equilibrado que se adapta al ancho del contenedor, sin provocar ningún reflujo del DOM.

## Puntos clave de integración

La exportación predeterminada es `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Devuelve `[sync, stop]`. Si se pasa `prop`, se escribe en la variable CSS especificada (por ejemplo, `'--hero-size'`); si se omite, se escribe directamente en `fontSize`.

El componente calcula una vez inmediatamente al montarse y reutiliza `watchLayout` de `dom/resize.js` para escuchar simultáneamente `ResizeObserver`, `document.fonts.ready` y `loadingdone`; tras un cambio de texto o idioma, se llama a `sync()` para actualizar. Si el contenido está vacío o el ancho del contenedor es `0`, se omite la actualización. Llamar a `stop()` desconecta los oyentes y elimina los estilos en línea o variables escritos.

La entrada de algoritmo puro `ui/textFit/fit.js` no depende del DOM; puede importarse de forma independiente y reutilizarse en pruebas o durante la compilación.

## Ejemplo de uso

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Disparar manualmente tras cambiar el texto
sync()
// Limpiar al desmontar
stop()
```

## Parámetros y valores de retorno

- `el`: elemento de texto que requiere adaptación del tamaño de fuente
- `min_size = 16`: tamaño de fuente mínimo (px)
- `max_size = 26`: tamaño de fuente máximo (px)
- `prop = ''`: nombre de la variable CSS destino; si está vacío, se escribe en `el.style.fontSize`
- `max_lines = 4`: número máximo de líneas permitido
- Devuelve `[sync, stop]`: función de recálculo manual y función de limpieza idempotente
