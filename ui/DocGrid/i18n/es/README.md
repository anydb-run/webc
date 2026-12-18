# Esqueleto de documento responsivo y alineación de layout de página

Sistema de rejilla responsivo basado únicamente en estilos, que reutiliza los tokens de layout `Lg` para proporcionar el marco de alineación con ancho máximo `.PageW`, así como las especificaciones de disposición para documentos de tres columnas (`.DocGrid`) y demostraciones de dos columnas (`.Col2`).

## Ejemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descripción de las clases de estilo

- `.PageW`：Reutiliza `--w-max` (por defecto `1360px`) y `--pad-x`, y mantiene la alineación pixel a pixel a izquierda y derecha con `.Nav` (el contenido como la barra lateral ya no necesita compensación mediante márgenes negativos).
- `.DocGrid`: las tres columnas ocupan todo el ancho de `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); en pantallas estrechas, la columna derecha `.Toc` se colapsa automáticamente y se reduce a una sola columna
- `.DocGrid.NoSide`: diseño de dos columnas cuando no hay navegación en el panel izquierdo
- `.DocGrid.NoToc`: al no haber índice a la derecha, se libera la columna derecha, permitiendo que el área de contenido principal utilice el ancho restante (compatible con combinaciones de `.WideSide` y `.NoSide`)
- `.DocGrid.WideSide`: amplía la columna izquierda (`--w-side-wide`, adecuada para índices de tarjetas de línea de tiempo); por debajo de `860px`, se colapsa a una sola columna
- `.Col2`: contenedor de dos columnas de igual ancho (se utiliza junto con las subcolumnas `.Col`); por debajo de `900px`, se colapsa en una sola columna
