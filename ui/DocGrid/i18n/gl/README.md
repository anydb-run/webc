# Estrutura básica de aliñamento para documentos responsivos e páxinas

Sistema de grella responsivo baseado só en estilos, que reutiliza as fichas de deseño de `Lg` para ofrecer o contorno exterior aliñado `.PageW` cunha anchura máxima, así como as normas de disposición para documentos de tres columnas (`.DocGrid`) e demostracións de dúas columnas (`.Col2`).

## Exemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrición das clases de estilo

- `.PageW`：reutiliza `--w-max` (por defecto `1360px`) e `--pad-x`, mantendo a axustaxe a nivel de píxel coa esquerda e a dereita con `.Nav` (o contido da barra lateral, etc., xa non require compensación mediante marxe negativa)
- `.DocGrid`: as tres columnas ocupan por completo `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); en pantallas estreitas, a columna dereita `.Toc` plega se automaticamente e redúcese a unha única columna
- `.DocGrid.NoSide`：disposición de dúas columnas cando non hai navegación á esquerda
- `.DocGrid.NoToc`: cando non hai índice á dereita, libérase a columna dereita e permítense que a área de texto principal aproveite a anchura restante (admítese a combinación con `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide`: amplía a columna esquerda (`--w-side-wide`, axeitado para índices de tarxetas cronolóxicas); por debaixo de `860px`, redúcese a unha única columna
- `.Col2`：contenedor de dúas columnas de igual ancho (úsase con subcolumnas `.Col`); redúcese a unha única columna por debaixo dos `900px`
