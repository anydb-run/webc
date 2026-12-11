# Materiais base e tokens de deseño do vidro líquido

Proporciona para todo o sitio tokens unificados de variables visuais e de deseño CSS en `:root`, así como a clase `.Lg` de superficie de vidro líquido semitransparente, permitindo ao anfitrión sobrescribir variables para personalizar o tema e a anchura da páxina cun só clic.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Variables e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradados de superficie e textura dos títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokens de deseño e ritmo: `--w-max` (anchura máxima global do contedor, por defecto `1360px`), `--inset-x` (compensación óptica do recheo interior de cápsulas e barras laterais, `21px`), `--pad-x` (`24px` en escritorio / `16px` en móbiles), `--sp-sec` (márxen superior dos títulos de sección, `16px` / `14px` en móbiles), `--nav-top` (desprazamento superior da barra lateral adherida, `68px`, que cambia automaticamente a `16px` no estado contraído de `:root.NavHide`)
- Clase de estilo `.Lg`: fondo de vidro esmerilado semitransparente, bordo fino e resalto interior superior
