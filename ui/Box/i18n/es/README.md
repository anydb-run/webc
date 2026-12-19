# Ventana modal emergente (compatible con máscara, botón de cierre y cierre con Esc)

La ventana emergente se muestra centrada en la pantalla y permite personalizar el contenido de la tarjeta. Se puede cerrar haciendo clic en el botón circular de cierre situado debajo de la tarjeta o en la superposición. Si se superponen varias ventanas emergentes, al pulsar `Esc` solo se cierra la que está en la capa superior.

## Tarjetas incrustadas

Llama a `boxCard(cls?)` para crear una tarjeta que comparte el aspecto de las ventanas emergentes. Inserta la tarjeta en la página con `$add(dom, card)`; el contenido lo monta quien realiza la llamada. Las tarjetas incrustadas no incluyen superposición, botón de cierre ni escucha de teclado, por lo que son adecuadas para la vista previa de formularios.

## Ventanas emergentes ya vinculadas

- [Confirm](https://webc.site/zh/ui/Confirm) espera la confirmación del usuario mediante `await Confirm(título, descripción)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) muestra un documento Markdown mediante `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializa la gestión de cuentas y, tras registrar los métodos de inicio de sesión necesarios, se llama directamente a `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) utiliza `const [, open] = init(load, submit)` y, a continuación, se llama a `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) y [Search](https://webc.site/zh/ui/Search) proporcionan, respectivamente, `i18nOpen` y `searchOpen`; al llamarlos, devuelven una función para cerrarlos manualmente.

## Esperar a la acción del usuario

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Confirmar'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` llama a `done()` para indicar que la operación se ha aceptado y devuelve `true`. La superposición, el botón de cierre, la tecla Esc o una señal de cancelación devuelven `false`. Al cerrarse, primero se desmonta el contenido y se restaura el foco original; después finaliza la espera.

## Gestionar ventanas emergentes y resultados

- `boxDialog(render, cls, dom?)` devuelve `[result, close]`. Al llamar a `done(value)` se completa la operación y se devuelve el resultado de negocio; al llamar a `close()` para cerrar, `await result` devuelve `false`.
- `boxScope(dialog)` devuelve `[open, dismiss]`. `await open(...args)` espera el resultado. Cuando se desmonta la página correspondiente, se llama a `dismiss()` para cerrar únicamente las ventanas emergentes abiertas en esa página; las operaciones de negocio ya enviadas continúan ejecutándose.

## Controlar manualmente el cierre

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenido del aviso')
  $add(card, title)
  return () => {}
})
```

## Descripción de los parámetros

- La exportación por defecto es `Box(render, dom?, cls?, onClose?, closable?)` y devuelve la función de cierre manual `close()`.
- `render(card, boxClose)`：monta el contenido de la ventana emergente y puede devolver una función de limpieza para cerrarla
- Contenedor de destino al que se adjunta; por defecto, utiliza `$root()`
- `cls`: Clase adicional que se añade al nodo raíz `.Box` (por ejemplo, `Wide` para una ventana emergente ancha)
- `onClose`: Callback de notificación tras cerrar la ventana emergente
- `closable`: Indica si se permite el cierre mediante la superposición, el botón de cierre o la tecla `Esc`. Valor predeterminado: `true`
