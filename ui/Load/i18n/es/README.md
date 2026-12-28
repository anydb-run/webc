# Animación de carga en CSS puro

Basta con importar `Load` por separado para mostrar la animación de carga circular. Si la página ya ha importado `Lg`, se utilizarán sus colores y su fondo de cristal; también se puede usar `--c-load` para definir el color del anillo. El componente se adapta automáticamente a la configuración del sistema que reduce los efectos dinámicos y no genera dependencias de JS en tiempo de ejecución.

## Puntos clave de integración

Coloca el nodo `Load` en el área que está esperando. Cuando comience la solicitud, establece `aria-busy` en el contenedor; al finalizar, elimina el indicador y restaura dicho estado. Dentro del botón, utiliza `Load Sm` y establece al mismo tiempo el atributo nativo `disabled`; es el llamador quien controla cuándo volver a habilitarlo.

## Ejemplos de uso

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descripción de las clases de estilo

- `.Load`: indicador de carga circular predeterminado de `24x24px`
- `.Load.Sm`: indicador compacto de `16x16px` para uso en línea o en botones
- `.Load.Big`: indicador de carga llamativo de `36x36px`
- `.LoadBox` muestra la animación de carga centrada dentro del área de contenido, con una altura mínima predeterminada de `120px`.
- `.LoadBox.LoadFloat` muestra la animación de carga en el centro de la ventana; es adecuada para la fase en la que el código de la ventana emergente aún no se ha descargado y la página todavía no dispone de un contenedor para ella. No bloquea los clics.
