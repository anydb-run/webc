# Barra de botones con iconos adaptativos

Ejecuta `webc add DropBar`. La barra de botones muestra una fila de iconos circulares en orden. Cuando no hay suficiente espacio, el último espacio muestra un botón triangular; al hacer clic, se expande [DropGrid](https://webc.site/zh/ui/DropGrid). Cuando el contenedor se ensancha, más botones vuelven a la fila.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Más formas de iniciar sesión', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` recibe un contenedor, una lista de `[callback, nombre de clase del icono]` y una clase opcional para el estilo de la barra de botones. El estilo del icono, como `.Google > .Ico`, se aplica tanto en la fila como en el panel.
- `init(title, label_li, aria_li?)` establece el nombre de lectura para el botón de expansión, el texto del panel y, opcionalmente, el texto de lectura para los botones de la fila. Si se omite el tercer argumento, se reutiliza el texto del panel.
- `unmount()` detiene la escucha de cambios de tamaño, cierra la capa emergente y elimina los botones.
