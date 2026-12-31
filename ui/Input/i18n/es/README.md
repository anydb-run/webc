# Campo de entrada con etiqueta flotante y efecto de vidrio líquido

Campo de entrada con etiqueta flotante implementado exclusivamente con CSS. Cuando no hay texto, la etiqueta se centra y actúa como marcador de posición; al enfocarse o al haber contenido, se reduce y se desplaza suavemente hacia arriba para convertirse en una etiqueta superior. Además, exporta una función de montaje ligera que permite actualizar in situ la etiqueta y el mensaje al cambiar de idioma, sin perder el contenido introducido ni el foco.

## Puntos clave de integración

Para el montaje solo se necesita el contenedor. Por defecto, se genera un cuadro de texto vacío. `init(label, hint?)` establece de una sola vez la etiqueta flotante y el mensaje de enfoque; el valor introducido, el estado obligatorio y el de deshabilitado se controlan directamente mediante el campo de entrada nativo. Antes de eliminar el formulario, llame a `unmount()`.

Para contraseñas se puede usar [InputPassword](https://webc.site/zh/ui/InputPassword) y para códigos de verificación, [InputCode](https://webc.site/zh/ui/InputCode). Tanto el campo de contraseña como el de verificación vinculado a una cuenta existente devuelven `[input, init, unmount]`.

## Ejemplo de uso

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

En una página HTML estática también se puede escribir directamente la siguiente estructura para reutilizar los estilos CSS puros:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfaz y parámetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta un `<label class="Input">` en `dom` y devuelve `[ipt, init, unmount]`
- `ipt`: elemento `<input>` nativo; se puede leer o escribir directamente en `.value` o establecer `.disabled = true`
- `init(label, hint?)` actualiza el texto in situ, conservando el contenido introducido y el foco. Si se omite el mensaje, se elimina el anterior, pero se mantiene el espacio en blanco necesario para los cambios de estado CSS.
- `unmount()`: desmonta el nodo y limpia los recursos

## Clases de estilo y descripción de estados

- `.Input`: campo de entrada flotante con efecto de vidrio líquido y una altura predeterminada de `52px`; admite posicionamiento lógico RTL y un resplandor de foco al pasar el cursor
- `.Input.Sm`: versión compacta con una altura de `42px` y bordes redondeados de `10px`, adecuada para barras de herramientas y filas combinadas de formularios
- `.Input.Mono`: cambia el contenido introducido a la fuente monoespaciada `--font-mono`, mientras que la etiqueta conserva la fuente sans serif habitual
- `.Input.Err`: estado de validación de error; el borde, el resplandor de foco, el cursor y la etiqueta flotante cambian uniformemente a un rojo de advertencia
- `input:disabled`: presenta automáticamente un fondo gris semitransparente y un cursor deshabilitado cuando el campo está desactivado

## Campos de entrada combinados

- `.InputStack` organiza los controles del formulario en vertical, de modo que los mensajes de error aparezcan justo debajo del campo correspondiente. Se puede modificar el espaciado mediante `--input-gap`.
- `.InputRow` permite mostrar el campo de entrada junto a controles como el selector de código de país o el botón de verificación; el campo ocupa el ancho restante.
- Por defecto, se importa `inputAction` desde `Input/action.js` para usarlo con [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` devuelve `{ input, init, row, button, unmount }`. Se pasa la clase de icono del botón y, a continuación, se le asignan un nombre accesible y una acción de clic. El interruptor para mostrar la contraseña y el selector de fecha comparten esta estructura.
- Al añadir `.InputGroup` a una fila combinada, el mensaje de error se sitúa debajo de toda la fila. El código de país, el botón de verificación y el interruptor de visualización de la contraseña permanecen en su sitio.

## Mensajes de error

Durante la introducción, se oculta el mensaje anterior. Cuando el campo pierde el foco, se comprueba el formato del contenido ya introducido; los campos obligatorios vacíos muestran un mensaje al enviar el formulario o al llamar a `reportValidity()`. Si varios campos presentan errores simultáneamente, el foco vuelve al primer campo erróneo. El mensaje se asocia al campo de entrada mediante `aria-errormessage`, conservando cualquier `aria-describedby` preexistente.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'El nombre de usuario no puede contener @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nombre de usuario')
inputRequired(name)
```

- `inputRequired(input)` establece el campo como obligatorio. En los cuadros de texto normales que no tienen un formato personalizado, también se bloquea el contenido compuesto únicamente por espacios en blanco. En las contraseñas se conservan los espacios introducidos por el usuario.
- `inputValidity(input, message, show?)` actualiza inmediatamente la validación nativa y devuelve el mensaje que se muestra en ese momento. Pase `false` durante la introducción para retrasar la visualización, o `true` en situaciones que requieran un aviso inmediato, como al seleccionar un archivo incorrecto. Al cambiar de idioma, omita el tercer parámetro para conservar el estado de visualización. Una cadena vacía elimina el error personalizado, pero las comprobaciones nativas de obligatoriedad y formato siguen activas.
- `Input` vincula automáticamente los mensajes. En controles nativos independientes, se puede llamar a `const unbind = inputFeedback(input)` después del montaje, como en el selector de archivos para el avatar. Antes de eliminarlo, llame a `unbind()`.
- Para los resultados determinados por varios campos, se puede usar `errorBox('EditError')` para crear un nodo de mensaje a nivel de formulario. El formulario escribe el texto cuando hay un fallo y lo borra cuando se vuelve a introducir la información o se reintenta. Los errores de red o los fallos al guardar no alteran la validez nativa de los campos.
