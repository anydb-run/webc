# Estrutura básica de aliñamento para documentos responsivos e páxinas

Sistema de grella responsivo baseado só en estilos, que reutiliza as fichas de deseño de `Lg` para ofrecer o contorno exterior aliñado `.PageW` cunha anchura máxima, así como as normas de disposición para documentos de tres columnas (`.DocGrid`) e demostracións de dúas columnas (`.Col2`).

## Puntos clave de integración

Importa os estilos na entrada da páxina e coloca os nodos existentes na orde da barra lateral esquerda, o corpo principal e o índice. Se non hai índice, engade `NoToc` ao contedor; se non hai barra lateral, engade `NoSide`. A alternancia entre puntos de interrupción xéstaa o CSS; a páxina non precisa rexistrar ningún escoitador do tamaño da xanela.

## Exemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrición das clases de estilo

- `.PageW`：reutiliza `--w-max` (por defecto `1360px`) e `--pad-x`, mantendo a axustaxe a nivel de píxel coa esquerda e a dereita con `.Nav` (o contido da barra lateral, etc., xa non require compensación mediante marxe negativa)
- `.DocGrid` fai que o corpo principal ocupe o ancho restante entre as dúas barras laterais. A barra lateral ten un ancho máximo de `236px` e o índice, de `216px`; ademais, limítanse respectivamente ao `34%` e ao `24%` do ancho do contedor. Cando o ancho da xanela non supere os `1100px`, ocúltase a `.Toc` dereita; cando non supere os `760px`, redúcese a unha soa columna.
- `.DocGrid.NoSide`：disposición de dúas columnas cando non hai navegación á esquerda
- `.DocGrid.NoToc`: cando non hai índice á dereita, libérase a columna dereita e permítense que a área de texto principal aproveite a anchura restante (admítese a combinación con `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide` aumenta o ancho máximo da barra lateral ata os `252px`, o que resulta axeitado para as tarxetas de liña temporal. Cando o ancho da xanela non supere os `1180px`, ocúltase o índice; cando non supere os `860px`, redúcese a unha soa columna.
- `.Col2` emprega Flex para que as dúas subcolumnas `.Col` teñan o mesmo ancho. Cando o ancho da xanela non supere os `900px`, as dúas columnas dispóñense unha enriba da outra.
