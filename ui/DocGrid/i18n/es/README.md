# Esqueleto de documento responsivo y alineación de layout de página

Sistema de rejilla responsivo basado únicamente en estilos, que reutiliza los tokens de layout `Lg` para proporcionar el marco de alineación con ancho máximo `.PageW`, así como las especificaciones de disposición para documentos de tres columnas (`.DocGrid`) y demostraciones de dos columnas (`.Col2`).

## Puntos clave de integración

Importe los estilos en el punto de entrada de la página y coloque los nodos existentes en el orden de barra lateral izquierda, cuerpo principal e índice. Si no hay índice, añada `NoToc` al contenedor; si no hay barra lateral, añada `NoSide`. El cambio de puntos de interrupción lo gestiona CSS, y la página no necesita registrar un escuchador del tamaño de la ventana.

## Ejemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descripción de las clases de estilo

- `.PageW`：Reutiliza `--w-max` (por defecto `1360px`) y `--pad-x`, y mantiene la alineación pixel a pixel a izquierda y derecha con `.Nav` (el contenido como la barra lateral ya no necesita compensación mediante márgenes negativos).
- `.DocGrid` hace que el cuerpo principal ocupe el ancho restante entre las dos barras laterales. La barra lateral tiene un ancho máximo de `236px` y el índice, de `216px`; ambos se limitan al `34%` y al `24%` del ancho del contenedor, respectivamente. Si el ancho de la ventana no supera los `1100px`, se oculta la `.Toc` derecha; si no supera los `760px`, se contrae a una sola columna.
- `.DocGrid.NoSide`: diseño de dos columnas cuando no hay navegación en el panel izquierdo
- `.DocGrid.NoToc`: al no haber índice a la derecha, se libera la columna derecha, permitiendo que el área de contenido principal utilice el ancho restante (compatible con combinaciones de `.WideSide` y `.NoSide`)
- `.DocGrid.WideSide` aumenta el ancho máximo de la barra lateral a `252px`, adecuado para las tarjetas de línea de tiempo. Si el ancho de la ventana no supera los `1180px`, se oculta el índice; si no supera los `860px`, se contrae a una sola columna.
- `.Col2` usa Flex para que las dos subcolumnas `.Col` tengan el mismo ancho. Si el ancho de la ventana no supera los `900px`, las dos columnas se disponen una debajo de la otra.
