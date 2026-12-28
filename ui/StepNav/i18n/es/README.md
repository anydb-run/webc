# Avanzar y retroceder dentro del mismo contenedor

Cada vez que se abre la página siguiente, se eliminan primero los nodos y los listeners de la página anterior. Al retroceder se llama a la función especificada para reconstruir la página, sin almacenar en caché el contenido de formularios como contraseñas o códigos de verificación.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalles' : 'Lista', 'Volver a la lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Ver detalles')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monta una nueva página y devuelve `[header, un_li]`. Añade la función de limpieza de esta página a `un_li`.
- Cuando se necesite un título, llama una vez a `header()`. Usa `init(title, backLabel)` para actualizar el texto, o coloca la barra de pestañas en `head`. Llama a `setBack(fn)` para cambiar la acción de retroceso; pasa `undefined` para ocultar el botón de retroceso.
- `nav.back()` tiene el mismo efecto que pulsar el botón de retroceso. Al salir del contenedor, llama a `nav.unmount()`.
