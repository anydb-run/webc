# Materiais base e tokens de deseño do vidro líquido

Proporciona para todo o sitio tokens unificados de variables visuais e de deseño CSS en `:root`, así como a clase `.Lg` de superficie de vidro líquido semitransparente, permitindo ao anfitrión sobrescribir variables para personalizar o tema e a anchura da páxina cun só clic.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Variables e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradados superficiais e textura dos títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, así como os degradados reutilizables definidos de forma unificada `--bg-ctl` (superficie de vidro para botóns/selectores), `--bg-err` (vermello de alerta), `--bg-hint` (tonalidade suave da cor temática), `--bg-lift`/`--bg-lift-hot` (superficie clara elevada e en estado de paso do rato), `--bg-code` (fondo de código); os compoñentes fan referencia directa mediante `var(--bg-*)`, sen volver definir por separado degradados de respaldo
- Tokens de disposición e ritmo: `--w-max` (anchura máxima global do contedor, por defecto `1360px`), `--pad-x` (escritorio `24px` / móbil `16px`), `--sp-sec` (espazo superior para títulos de sección `16px` / móbil `14px`), `--nav-top` (desprazamento superior da barra lateral fixada `68px`; en `:root.NavHide` no estado contraído cambia automaticamente a `16px`)
- Clase de estilo `.Lg`: fondo de vidro esmerilado semitransparente, bordo fino e resalto interior superior
