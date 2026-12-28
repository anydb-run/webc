# Materiais base e tokens de deseño do vidro líquido

Proporciona para todo o sitio tokens unificados de variables visuais e de deseño CSS en `:root`, así como a clase `.Lg` de superficie de vidro líquido semitransparente, permitindo ao anfitrión sobrescribir variables para personalizar o tema e a anchura da páxina cun só clic.

## Puntos clave de integración

Na entrada do compoñente que empregue material de vidro, importa `./ui/Lg/_.js`. Engade directamente a clase `Lg` ao contedor ou referencia as seguintes variables nos estilos do compoñente. A sobreescritura do tema debe aplicarse ao contedor correspondente; non é necesario rexistrar devolucións de chamada de JavaScript.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Iconas xerais

Emprega `mask-image` para referenciar `--ico-chevron` (frecha en zigzag), `--ico-check` (marca de verificación) ou `--ico-clear` (símbolo circular de limpeza), e usa `currentColor` para que siga a cor do texto. A frecha en zigzag apunta cara á dereita por defecto. Establece `scale var(--ico-forward-x) 1` para indicar avanzar e `scale var(--ico-back-x) 1` para indicar retroceder. A dirección segue a do contedor máis próximo con `dir="rtl"` ou `dir="ltr"`.

## Variables e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradados superficiais e textura dos títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, así como os degradados reutilizables definidos de forma unificada `--bg-ctl` (superficie de vidro para botóns/selectores), `--bg-err` (vermello de alerta), `--bg-hint` (tonalidade suave da cor temática), `--bg-lift`/`--bg-lift-hot` (superficie clara elevada e en estado de paso do rato), `--bg-code` (fondo de código); os compoñentes fan referencia directa mediante `var(--bg-*)`, sen volver definir por separado degradados de respaldo
- Tokens de disposición e ritmo: `--w-max` (anchura máxima global do contedor, por defecto `1360px`), `--pad-x` (escritorio `24px` / móbil `16px`), `--sp-sec` (espazo superior para títulos de sección `16px` / móbil `14px`), `--nav-top` (desprazamento superior da barra lateral fixada `68px`; en `:root.NavHide` no estado contraído cambia automaticamente a `16px`)
- `.Lg` proporciona un fondo de vidro xateado semitransparente, un bordo fino e un resalte superior.
- `.LgPanel` proporciona o bordo, a sombra e os límites de tamaño da área de visualización para a capa emerxente despregable. `.LgOption` utiliza Flex para alinear en columnas separadas o nome da opción e o texto auxiliar.
- `.LgEllipsis` mostra como puntos suspensivos o texto dunha soa liña que exceda o ancho dispoñible. Cando se sitúe dentro dun contedor Flex anidado, establécese `min-width: 0` no elemento pai que deba contraerse.
