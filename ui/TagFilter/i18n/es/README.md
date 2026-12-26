# Selector desplegable para filtrar tarjetas por etiqueta

Hidrata el desplegable `.TagFilter` generado directamente por el servidor (estructura DOM de `ui/Select`) para convertirlo en un `Select` interactivo. Tras seleccionar una etiqueta, oculta las `.TlCard` que no coincidan dentro del scope, así como los `.TlYear` que no contengan ninguna tarjeta visible.

## Puntos clave de integración

Pase a `tagFilter(scope)` el nodo raíz que contenga tanto la barra de filtrado como las tarjetas de la línea de tiempo. El filtrado solo afecta a este contenedor. Vincule una vez cada uno para la barra principal y el cajón, y al destruirlos, llame respectivamente a sus funciones de limpieza. Opcionalmente, el segundo parámetro puede especificar el valor de la etiqueta seleccionada inicialmente; si se omite, se seleccionan todas.

## Ejemplo de uso

```js
// El scope generado directamente por la página o clonado contiene .TagFilter y .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convenciones

- Los nodos de opción son `.Opt[data-val]`; un `data-val` vacío indica «todos». `.OptTxt` contiene el nombre de la etiqueta, y opcionalmente `.OptMeta` muestra el número de artículos.
- Las tarjetas `.TlCard[data-tag]` almacenan slugs de etiquetas separados por espacios.
- Devuelve una función de desmontaje; se puede volver a llamar sobre el contenido clonado del cajón, aplicando filtros de forma independiente en cada caso.
