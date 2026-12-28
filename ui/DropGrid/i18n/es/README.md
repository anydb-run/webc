# Menú de iconos con disposición automática

Ejecuta `webc add DropGrid`. El botón circular con triángulo despliega un panel de iconos, ideal para barras de herramientas y ventanas emergentes de inicio de sesión. El panel calcula el número de filas y columnas según el ancho del contenedor, el espacio disponible en la ventana y la etiqueta más larga; la última fila se centra. Si no hay suficiente altura, se puede desplazarse.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Más acciones', ['Copiar', 'Compartir'])
```

- `DropGrid(dom, item_li, cls?)` dispone los iconos usando el ancho de `dom`. `cls` define el estilo del botón activador; por defecto es `BtnC`.
- Cada elemento es `[callback, clase del icono]` y se configura mediante `.CopyIcon > .Ico`. `init(title, label_li)` actualiza simultáneamente el nombre para lectores de pantalla del botón y el texto de las opciones; los paneles ya desplegados se vuelven a medir.
- Las teclas de dirección permiten moverse entre filas o a izquierda y derecha; Enter ejecuta la acción y Esc colapsa el panel, devolviendo el foco al botón. El componente reutiliza la lógica de posicionamiento y cierre de [DropMenu](https://webc.site/zh/ui/DropMenu). Llama a `unmount()` antes de eliminarlo.
- Si necesitas mostrar directamente algunos botones fuera del panel, usa [DropBar](https://webc.site/zh/ui/DropBar).
