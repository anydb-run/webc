# Menú de acciones desplegable

Despliega las acciones con el botón triangular. El menú se muestra en la capa superior del navegador y puede colocarse dentro de una ventana emergente o una lista con desplazamiento. Se cierra automáticamente al hacer clic fuera del menú o al desplazarse por la lista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Más acciones', ['Renombrar', 'Crear copia'])
```

- `DropMenu` es adecuado para operaciones con texto. En los elementos individuales, el icono y el texto se centran juntos. En los menús con varios elementos, el ancho se determina según la fila más larga y el texto se alinea a la izquierda.
- Cada elemento del menú es `[callback, nombre de clase de estilo del icono?]`. Si se pasa un nombre de clase, se puede usar `.nombreDeClase > .Ico` para configurar el icono.
- El tercer parámetro es el nombre de la clase de estilo del botón que activa el menú. `DropMenu` utiliza `BtnIco` por defecto.
- En el callback de `$i18n`, llama a `init(nombre del menú, lista de textos de los elementos del menú)` para cambiar el idioma. El botón y el menú comparten el mismo nombre de accesibilidad y no muestran una burbuja al pasar el cursor.
- Usa las teclas de flecha arriba y abajo para abrir el menú o mover el foco; presiona Enter para ejecutar y Esc para cerrar y volver al botón que lo activó.
- Llama a `unmount()` para eliminar el componente y los listeners.

## Puntos clave de integración

Primero proporciona el callback de clic para cada elemento y luego usa `init(trigger, label_li)` para establecer los nombres del botón y de los elementos del menú en el mismo orden. Si solo cambias el idioma, basta con restablecer las etiquetas. Al desmontar, llama a `unmount()`.

## Parámetros y exportaciones

- Exportación por defecto: `DropMenu(dom, item_li, cls = 'BtnIco')`, que devuelve `[init, unmount]`. Cada elemento es `[pick, iconClass?]`, y `cls` es el nombre de la clase de estilo del botón que activa el menú.
- Exportación por nombre: `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, que devuelve `[init, buttons, unmount]`. `panel_cls` añade una clase al panel, `fit(menu, width, height)` ajusta el diseño de la capa flotante y `nextRow(buttons, index, delta)` gestiona el movimiento con las teclas de dirección en una cuadrícula de varias filas.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` recibe un nodo de elemento de menú ya creado y devuelve `[init, unmount]`. Tras la selección, primero se colapsa el menú y luego se llama a `onPick(index)`, conservando el salto nativo del enlace. Para los menús de enlaces externos, se puede usar directamente [LinkMenu](https://webc.site/zh/ui/LinkMenu).

El panel de iconos utiliza [DropGrid](https://webc.site/zh/ui/DropGrid); para recopilar automáticamente los botones, utiliza [DropBar](https://webc.site/zh/ui/DropBar); si necesitas marcar el elemento actual, utiliza [DropChoice](https://webc.site/zh/ui/DropChoice).
