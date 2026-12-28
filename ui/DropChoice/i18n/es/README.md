# Menú desplegable de selección única con flecha

Ejecuta `webc add DropChoice`. Adecuado para alternar entre un modo junto a un título fijo. El elemento actual se muestra con texto azul y una flecha SVG a la izquierda; al reabrir, el foco cae en el elemento actual.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Inicio de sesión con móvil', ['Inicio de sesión con contraseña', 'Inicio de sesión con SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` recibe en orden los callbacks de las opciones; el estilo predeterminado del botón activador es `BtnIco`.
- `init(title, label_li, index?)` establece el nombre para lector de pantalla, el texto de las opciones y el índice de selección, que parte de cero. En la primera ejecución, se selecciona por defecto el primer elemento. Al cambiar de idioma, omitir el índice conserva la selección.
- Al seleccionar, el menú se cierra y se invoca el callback correspondiente. Las teclas de flecha arriba y abajo mueven el foco; Esc lo cancela. `unmount()` elimina el botón, el panel y los escuchadores.
- Para operaciones de un solo uso, usa [DropMenu](https://webc.site/zh/ui/DropMenu); para cuadrículas de iconos, usa [DropGrid](https://webc.site/zh/ui/DropGrid).
