# Edita y guarda en la línea original

En el lado izquierdo se muestran el nombre del campo y su valor actual; si el valor está vacío, solo se muestra el nombre del campo. Haz clic en el lápiz para desplegar el formulario, presiona Enter para guardar o Esc para cancelar. La validación de campos la gestiona [Input](https://webc.site/zh/ui/Input). Si el envío se rechaza o se produce una excepción en la solicitud, se muestra un aviso sobre el botón de acción y se conserva el borrador para poder reintentar.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Ciudad')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Ciudad actual', 'Introduce el nombre de la ciudad')
```

- `EditRow(dom, value, editor, onSaved?, render?)` recibe la cadena actual y el editor. Por defecto, se muestra como texto; también puedes usar `render(dom, value)` para mostrar avatares u otros contenidos y devolver opcionalmente una función de limpieza.
- `editor(form, value)` devuelve `[primer campo de entrada, submit, unmount]`. Al enviar, se llama a `submit()`; si se completa con éxito, devuelve la nueva cadena de visualización; si se rechaza, devuelve `null`; si se produce una excepción, se lanza directamente. Admite envíos asíncronos y conserva la entrada introducida en caso de fallo.
- `init(title, invalid?, action?)` actualiza el nombre del campo, el mensaje de rechazo y el aviso del icono, conservando el contenido que se está editando. Un botón externo también puede llamar a `start(button)` para iniciar la edición.
- Tras completarse con éxito, se llama a `onSaved(value)`. Al llamar a `unmount()`, se limpian el formulario y el contenido visualizado; aun así, las guardadas ya enviadas seguirán notificando al llamador.

## Usar por separado la línea de visualización y el formulario

- `editLine(dom, onEdit, pos?)` devuelve la línea de visualización. Llama a `init(title, value, action)` para actualizar el texto. En el lado izquierdo, `leading` permite montar un avatar y `current` muestra el valor actual. El lápiz utiliza [Pop](https://webc.site/zh/ui/Pop) para mostrar consejos de acción, situados por defecto a la izquierda. Al hacer clic en el lápiz se llama a `onEdit`; al abandonar la página se llama a `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` monta el formulario en el contenedor especificado y devuelve `[init, unmount]`. Llama a `init(invalid)` para establecer el mensaje de rechazo. El editor puede recibir un tercer parámetro correspondiente al botón de guardar, al que se le puede establecer `disabled` antes de que el contenido esté listo.
- Si solo necesitas modificar una línea de texto corta, puedes usar directamente [InlineEdit](https://webc.site/zh/ui/InlineEdit).
