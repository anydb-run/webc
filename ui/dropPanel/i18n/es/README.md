# Muestra una capa flotante cerca del botón de activación y gestiona el momento de su cierre

Reutilizable por Select, SelectSearch, DropMenu e InputDate. Combina con el estilo LgPanel de Lg para unificar bordes, esquinas redondeadas, fondo y sombras. La capa flotante utiliza el nivel superior del navegador para evitar que el contenedor con desplazamiento la recorte. El llamador es responsable del contenido, el rol, el evento de activación y el foco tras la apertura.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` contiene el botón de activación `trigger` y la capa flotante `menu`. El cuarto parámetro permite especificar el elemento de posicionamiento; por defecto, se utiliza el botón.
- El quinto parámetro `fit(menu, width, height)` puede ajustar el tamaño de la cuadrícula según el ancho de la fila exterior y el alto disponible, priorizando la visualización en la parte superior.
- `isOpen()` consulta el estado. El atributo `aria-expanded` del elemento activador indica el estado de expansión; el estilo de la capa flotante puede seleccionarse mediante `:popover-open`. `position()` reposiciona la capa después de que cambie el contenido.
- `close()` la oculta; `dismiss()` también devuelve el foco al botón. Pulsar Esc equivale a `dismiss()`. Se oculta al hacer clic fuera, al perder el foco, al desplazarse en el elemento exterior o al cambiar el tamaño de la ventana.
- `unmount()` la oculta y limpia los escuchadores; el nodo debe ser eliminado por el llamador.
