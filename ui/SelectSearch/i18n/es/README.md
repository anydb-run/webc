# Menú desplegable de selección única que permite buscar por nombre, código abreviado y alias

Introduzca una palabra clave para filtrar las opciones; use las teclas de dirección y Enter para confirmar, o haga clic con el ratón o la pantalla táctil. Esc cancela la edición y restaura la opción original. Al salir del campo de entrada, el contenido que coincida exactamente se confirmará automáticamente. La capa flotante se posiciona con [dropPanel](https://webc.site/zh/ui/dropPanel); las listas largas reutilizan la barra de desplazamiento virtual de [Scroll](https://webc.site/zh/ui/Scroll) y ajustan su altura según el contenido tras el filtrado.

```js
const city = SelectSearch(form)
city.init('Ciudad', [['tokyo', 'Tokio'], ['paris', 'París']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeropuerto', [
  ['pudong', 'Shanghái-Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio-Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` se monta dentro de `dom`. Cuando el usuario confirma una nueva opción, se llama a `onChange(value)`. Por defecto, la capa flotante tiene el mismo ancho que el campo de entrada; también se puede pasar una fila de formulario combinada como elemento de alineación.
- `init(label, item_li, value?)` actualiza in situ la etiqueta y las opciones. Cada elemento tiene la forma `[valor_único, nombre, código_abreviado?, lista_de_alias?]`; todos los campos son cadenas de texto y la lista de alias es un array de cadenas. El nombre admite coincidencias parciales, mientras que el código abreviado y los alias admiten coincidencias por prefijo. Si se establece un código abreviado, este se muestra tras la selección y el nombre aparece flotando encima.
- Si se omite `value`, se conserva la selección actual; si esta deja de ser válida, se selecciona el primer elemento. Una lista vacía deshabilita el campo de entrada. Al actualizar la lista, se conservan las palabras clave que se están introduciendo.
- `input` es el campo de entrada nativo. `getVal()` devuelve el valor confirmado; si la lista está vacía, devuelve una cadena vacía. `isEditing()` indica si hay actualmente una entrada pendiente de confirmar.
- `setVal(value, notify = false)` establece la opción; por defecto no activa el callback. Los valores inexistentes se ignoran.
- `unmount()` cierra la capa flotante y limpia los nodos, los escuchadores y las suscripciones de idioma.
