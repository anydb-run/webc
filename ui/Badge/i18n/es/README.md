# Estilos de insignias de recuento y píldoras de estado

Insignia de píldora miniatura de vidrio semitransparente de estilo puro (`.Badge`), con fondo de tono atenuado, borde fino y sutil brillo superior; por defecto utiliza tipografía numérica de ancho fijo a `11px` e incluye cinco variantes semánticas: neutra, principal, éxito, aviso y error.

## Puntos clave de integración

Tras importar los estilos, añade `Badge` al nodo de recuento. Para actualizar la cantidad, modifica directamente el texto; para cambiar el estado, alterna entre clases como `Ok` o `Err`, sin necesidad de inicializar ni suscribirse. Si usas colores para indicar el estado, conserva también la descripción textual.

## Ejemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripción de las clases de estilo

- `.Badge`: píldora de conteo base de vidrio (`20px` de altura, `11px` de tamaño), activa `tabular-nums` para números de ancho fijo
- `.Badge.Main`: insignia con fondo y borde de tono principal atenuado
- `.Badge.Ok`: insignia con fondo y borde verde atenuado
- `.Badge.Warn`: insignia con fondo y borde ámbar atenuado
- `.Badge.Err`: insignia con fondo y borde rojo atenuado
