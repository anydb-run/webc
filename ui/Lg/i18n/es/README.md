# Materiales base y tokens de diseño para vidrio líquido

Proporciona tokens unificados de variables CSS en `:root` para la apariencia y el diseño de todo el sitio, así como la clase `.Lg` de superficie de vidrio líquido semitransparente, permitiendo que el anfitrión sobrescriba las variables para personalizar el tema y el ancho de página con un solo clic.

## Ejemplos de uso

```js
const panel = $div('Lg')
```

## Variables y estilos integrados

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradados de superficie y textura de los títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokens de diseño y ritmo: `--w-max` (ancho máximo global del contenedor, por defecto `1360px`), `--inset-x` (compensación óptica de relleno para cápsulas y barras laterales, `21px`), `--pad-x` (`24px` en escritorio / `16px` en móvil), `--sp-sec` (espacio superior de los títulos de sección, `16px` / `14px` en móvil), `--nav-top` (desplazamiento superior de la barra lateral fija, `68px`, que en el estado contraído `:root.NavHide` cambia automáticamente a `16px`)
- Clase de estilo `.Lg`: fondo de cristal esmerilado semitransparente, borde fino y resalte superior interior
