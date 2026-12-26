# Esperar a la confirmación del usuario antes de ejecutar la operación

Aplicable a operaciones que requieren una confirmación adicional, como refrescar tokens o eliminar registros. Al hacer clic en confirmar se devuelve `true`; al cancelar, presionar Esc, hacer clic en la superposición o en el botón de cierre inferior se devuelve `false`. Una vez que la ventana emergente se cierra y se restaura el foco original, el llamador decide si inicia la solicitud.

```js
if (await Confirm('¿Refrescar el token?')) await refresh()
```

## Nombrar los botones según la operación

```js
const accepted = await Confirm(
  '¿Eliminar el token?',
  'Una vez eliminado, no se podrá recuperar. Las aplicaciones asociadas perderán el permiso de acceso.',
  'Eliminar token',
  'Mantener'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` devuelve un `Promise<boolean>`. El título es obligatorio; la descripción se oculta por defecto, y los botones muestran «Confirmar» y «Cancelar» por defecto.
- Todos los textos se muestran como texto plano. Al abrirse, el foco se sitúa en el botón de cancelar; se puede cambiar entre botones con Tab, y ejecutar la operación actual con Enter o Espacio.
- Cada llamada se espera de forma independiente. Si se abren varias ventanas superpuestas, Esc solo cancela la que está en la capa superior.

## Actualizar el texto y cerrar anticipadamente

```js
const [result, init, close] = confirmOpen('¿Eliminar el token?')
init('¿Eliminar el token?', 'Una vez eliminado, no se podrá recuperar.', 'Eliminar', 'Mantener')
```

- En el callback `$i18n` de la página, llame a `init(title, detail?, accept?, cancel?)` para actualizar el texto in situ y mantener el foco. El texto predeterminado de los botones se actualiza según el idioma.
- Al desmontar la página, llame a `close()` para cancelar únicamente esta confirmación; las llamadas repetidas no tienen efecto. El valor devuelto por `await result` es el mismo que el de `await Confirm(...)`.
- Al personalizar el diseño de [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` devuelve `[init, unmount]`. Al hacer clic en un botón se llama a `done(true)` o `done(false)`; la capa externa gestiona el cierre y el desmontaje.
