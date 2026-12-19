# Estilos de insignias de recuento y píldoras de estado

Insignia tipo pastilla de vidrio con estilo puro (`.Badge`) que comparte la superficie de vidrio (`--bg-ctl`), el borde de filigrana y la sombra suave con `.BtnC`/`.BtnP`; por defecto usa tipografía numérica monoespaciada e incluye variantes semánticas estándar, de color principal, de éxito y de advertencia.

## Puntos clave de integración

Tras importar los estilos, añade `Badge` al nodo de recuento. Para actualizar la cantidad, modifica directamente el texto; para cambiar el estado, alterna entre clases como `Ok` o `Err`, sin necesidad de inicializar ni suscribirse. Si usas colores para indicar el estado, conserva también la descripción textual.

## Ejemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripción de las clases de estilo

- `.Badge`: pastilla de recuento básica de vidrio (`20px` de alto), con `tabular-nums` para números monoespaciados
- `.Badge.Main`: etiqueta de texto con contorno del color principal
- `.Badge.Ok`: etiqueta de texto con contorno verde
- `.Badge.Err`: etiqueta de texto con contorno rojo
