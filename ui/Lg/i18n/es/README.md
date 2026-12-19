# Materiales base y tokens de diseño para vidrio líquido

Proporciona tokens unificados de variables CSS en `:root` para la apariencia y el diseño de todo el sitio, así como la clase `.Lg` de superficie de vidrio líquido semitransparente, permitiendo que el anfitrión sobrescriba las variables para personalizar el tema y el ancho de página con un solo clic.

## Puntos clave de integración

En el punto de entrada del componente que utiliza el material de vidrio, importe `./ui/Lg/_.js`. Aplique directamente la clase `Lg` al contenedor o haga referencia a las variables siguientes en los estilos del componente. La sobrescritura del tema debe aplicarse al contenedor correspondiente; no es necesario registrar callbacks de JavaScript.

## Ejemplos de uso

```js
const panel = $div('Lg')
```

## Iconos genéricos

Utilice `mask-image` para referenciar `--ico-chevron` (flecha en zigzag), `--ico-check` (marca de verificación) o `--ico-clear` (círculo de borrado), y use `currentColor` para que siga el color del texto. La flecha en zigzag apunta hacia la derecha por defecto. Establezca `scale var(--ico-forward-x) 1` para indicar avanzar y `scale var(--ico-back-x) 1` para indicar retroceder. La dirección sigue al contenedor más cercano con `dir="rtl"` o `dir="ltr"`.

## Variables y estilos integrados

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Superficies en degradado y textura de títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, así como los degradados de reuso definidos de forma unificada: `--bg-ctl` (superficie acristalada de botones/selectores), `--bg-err` (rojo de advertencia), `--bg-hint` (tono claro del color temático), `--bg-lift`/`--bg-lift-hot` (superficie elevada en tono claro y estado hover), `--bg-code` (fondo de código); los componentes los invocan directamente mediante `var(--bg-*)`, sin definir un degradado de respaldo propio
- Tokens de diseño y ritmo: `--w-max` (ancho máximo global del contenedor, por defecto `1360px`), `--pad-x` (escritorio `24px` / móvil `16px`), `--sp-sec` (espacio superior de títulos de sección `16px` / móvil `14px`), `--nav-top` (desplazamiento superior de la barra lateral adherida `68px`, en el estado contraído de `:root.NavHide` cambia automáticamente a `16px`)
- `.Lg` proporciona un fondo de vidrio esmerilado semitransparente, un borde fino y un resalte en la parte superior.
- `.LgPanel` proporciona el borde, la sombra y la restricción de tamaño de la ventana para el panel desplegable. `.LgOption` usa Flex para alinear el nombre de la opción y el texto auxiliar en columnas separadas.
- `.LgEllipsis` muestra un texto de una sola línea que excede el ancho disponible como puntos suspensivos. Cuando se coloca dentro de un contenedor Flex anidado, establezca `min-width: 0` en el elemento padre que deba contraerse.
