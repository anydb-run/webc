# Materiales base y tokens de diseño para vidrio líquido

Proporciona tokens unificados de variables CSS en `:root` para la apariencia y el diseño de todo el sitio, así como la clase `.Lg` de superficie de vidrio líquido semitransparente, permitiendo que el anfitrión sobrescriba las variables para personalizar el tema y el ancho de página con un solo clic.

## Ejemplos de uso

```js
const panel = $div('Lg')
```

## Variables y estilos integrados

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Superficies en degradado y textura de títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, así como los degradados de reuso definidos de forma unificada: `--bg-ctl` (superficie acristalada de botones/selectores), `--bg-err` (rojo de advertencia), `--bg-hint` (tono claro del color temático), `--bg-lift`/`--bg-lift-hot` (superficie elevada en tono claro y estado hover), `--bg-code` (fondo de código); los componentes los invocan directamente mediante `var(--bg-*)`, sin definir un degradado de respaldo propio
- Tokens de diseño y ritmo: `--w-max` (ancho máximo global del contenedor, por defecto `1360px`), `--pad-x` (escritorio `24px` / móvil `16px`), `--sp-sec` (espacio superior de títulos de sección `16px` / móvil `14px`), `--nav-top` (desplazamiento superior de la barra lateral adherida `68px`, en el estado contraído de `:root.NavHide` cambia automáticamente a `16px`)
- Clase de estilo `.Lg`: fondo de cristal esmerilado semitransparente, borde fino y resalte superior interior
