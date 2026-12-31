# Editar una línea de texto en su lugar

Adecuado para textos cortos como nombres de usuario o apodos. Al hacer clic en el lápiz o hacer doble clic en el valor actual, el cuadro de texto reemplazará la línea de visualización y seleccionará el texto original. Presione Enter o haga clic en la marca de verificación para guardar, o presione Esc o haga clic en la X para cancelar. Al cambiar el foco, se conservará el borrador.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nombre de usuario', 'Este nombre de usuario ya está en uso')
```

- `rename(value)` recibe el texto sin espacios al inicio ni al final. Si el guardado se completa correctamente, devuelve `1`; si se rechaza, devuelve `0`; en caso de error de red, lanza una excepción directamente. Admite devoluciones asíncronas.
- No se puede enviar contenido vacío. Si el contenido no cambia, se colapsa directamente. Si el guardado falla, se conserva la entrada; se puede reintentar tras realizar modificaciones. Solo cuando el cambio se realiza con éxito se llama a la función opcional `onSaved(value)`.
- El último parámetro es el `autocomplete` del cuadro de texto nativo; por defecto es `off`.
- `init(title, invalid?)` actualiza el título y el mensaje de rechazo. Al cambiar de idioma, se puede volver a llamar sin alterar la entrada actual.
- Un botón externo puede llamar a `start()` para iniciar la edición. Al abandonar la página, llame a `unmount()`.

Al enviar varios cuadros de texto simultáneamente, se puede usar `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) para montar el formulario en una página independiente.
