# Cambiar una configuración

Se puede cambiar haciendo clic en el texto, en el interruptor o presionando la barra espaciadora después de enfocarlo. El interruptor utiliza una casilla de verificación nativa y admite el envío de formularios, el restablecimiento y las operaciones con teclado.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar existente')
```

- `Switch(dom, checked, onChange)` está desactivado por defecto. Cuando el usuario lo conmuta, se llama a la función opcional `onChange(checked)`, pasando un valor booleano.
- `init(text)` establece la etiqueta visible y el nombre para lectores de pantalla. Se puede volver a llamar al cambiar de idioma; el estado del interruptor se mantiene inalterado.
- Utilice `input.checked` para leer o establecer el estado. Asignar un valor mediante código no dispara el callback. Establecer `input.disabled = true` deshabilita temporalmente el interruptor.
- Llame a `unmount()` para eliminar el nodo y los escuchadores de eventos.
