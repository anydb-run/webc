# Configuración de cuenta por combinación según necesidad

Use `init(load)` para crear la página de configuración y añadir campos con `push` en el orden de visualización. Cada instancia se configura de forma independiente; los campos no añadidos no se muestran. La configuración mínima requiere un solo campo.

```js
const settings = init(load).push(nameField(rename))
```

Al abrir la página de configuración se muestra primero `Load`; una vez lista la información, se muestra el resumen. El menú y el cuadro de confirmación de eliminación se cargan solo al abrir la lista de contactos; durante la carga se muestra `Load`. Los componentes de entrada de número de teléfono, código de verificación, contraseña o recorte de imagen se cargan solo al entrar en la página de edición correspondiente. Durante la espera se puede volver; los resultados tardíos no sobrescriben la página actual.

El interruptor "Perfil existente" en la demostración sirve para comparar las dos entradas: subir y recortar. Al apagarlo y volver a encenderlo, se restaura el perfil guardado anteriormente. El interruptor solo afecta a la demostración; al integrar, el estado de visualización lo determina la dirección del perfil en la información.

## Campos combinados

`push(...field_li)` devuelve la misma función de montaje y permite llamadas en cadena. Los campos añadidos durante la apertura de la página conservan las entradas existentes y la cuenta atrás del código de verificación.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` es la `init` de [Auth](https://webc.site/zh/ui/Auth). También se puede llamar directamente `const unmount = settings(dom, uid, onSaved, onBack)`. Al pasar `onBack`, la página principal muestra un botón de volver. Tras guardar correctamente, se llama a la opcional `onSaved` para notificar externamente la actualización de la lista de cuentas. Al salir de la página, llamar a `unmount()`.

## Modos de edición

- Sin perfil, se muestra "Perfil"; al tocar el texto o el lápiz se elige la imagen directamente. Con perfil, al tocar la imagen o el lápiz se accede a [ImgCrop](https://webc.site/zh/ui/ImgCrop), donde se puede recortar de nuevo o cambiar la imagen. El perfil solo se actualiza tras guardar.
- El nombre de usuario se edita in situ con [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter guarda, Esc cancela.
- La contraseña y los datos de contacto se editan en páginas independientes. Al volver se descartan los cambios no guardados. La página principal de configuración solo muestra el correo principal y el número de teléfono principal.

## Lectura de información

`load(uid, signal)` devuelve `[nombre, lista de correos, lista de teléfonos, dirección de perfil, si hay contraseña]`. Cada dato de contacto es `[valor, es principal]`. Cada tipo de contacto tiene un único elemento principal; las listas vacías usan `[]` y la ausencia de perfil usa cadena vacía. No devolver la contraseña.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` es el ID de usuario de la fila desde la que se abre la configuración, que puede diferir de la cuenta actual. El servidor debe verificar el estado de sesión y los permisos de operación según ese ID. Una falla de carga se puede reintentar; al salir de la página de configuración se cancela la carga y se ignoran los resultados tardíos.

## Guardar datos del perfil

Un callback puede devolver el resultado directamente o devolver una Promise. Excepto en la subida y el envío del código de verificación, un guardado exitoso devuelve `1`, un rechazo devuelve `0` y las excepciones de la solicitud se lanzan directamente. En caso de fallo se conserva la entrada. Durante el guardado no se permiten envíos repetidos. Tras volver o cerrar el cuadro de diálogo, las operaciones ya enviadas continúan ejecutándose y, al terminar con éxito, se notifica al exterior que se actualice.

- `rename(uid, name)` guarda el nombre de usuario con los espacios en blanco iniciales y finales eliminados; corresponde al nombre de visualización en la lista de cuentas.
- `upload(uid, file)` recibe un archivo PNG recortado de 512 × 512. En caso de éxito devuelve una URL de avatar visualizable; en caso de fallo, devuelve una cadena vacía. Puede usarse `avatarField(upload, renderAvatar)` para personalizar la visualización del avatar; `renderAvatar(dom, url)` devuelve una función de desmontaje. La URL del avatar debe ser legible por el lienzo. Si el valor mostrado es un identificador de recurso, puede pasarse un tercer parámetro `source(value, container)` que devuelva una URL de imagen legible.
- El cuarto parámetro de `avatarField(upload, renderAvatar, source, min_size)` permite especificar el lado mínimo de recorte en la imagen original. De forma predeterminada se conservan 256 píxeles para una visualización de 2×. Con la renderización predeterminada puede escribirse `avatarField(upload, undefined, undefined, 320)`. Si falla la decodificación de la imagen o las dimensiones son insuficientes, no se puede guardar.
- `changePassword(uid, current, next)` modifica la contraseña. Al establecerla por primera vez, `current` es una cadena vacía. La interfaz solicita confirmar la nueva contraseña dos veces; el servidor valida la contraseña actual y la nueva.

## Varios correos electrónicos y números de teléfono

Ambos tipos de datos de contacto comparten el mismo conjunto de operaciones. La primera vez que se hace clic en el icono del lápiz, se añade directamente. Si ya hay registros, al hacer clic en el lápiz se entra en la lista de administración; el botón de más en la parte inferior permite añadir más registros. Cada entrada puede editarse. En el menú de los demás elementos puede marcarse como principal o confirmarse la eliminación. Para eliminar el elemento principal, primero se debe establecer otro como principal.

- `send(uid, value, signal)` envía un código de verificación a un nuevo correo electrónico o número de teléfono y devuelve los segundos de espera para reenviar. Si el envío falla, se lanza una excepción. Al cancelar la edición se interrumpe el envío. El número de teléfono incluye el prefijo internacional, por ejemplo `+8613900000000`.
- `save(uid, previous, value, code)` valida y añade o reemplaza un dato de contacto. Al añadir, `previous` es una cadena vacía y la primera entrada pasa a ser automáticamente el elemento principal. Al reemplazar, se conserva el estado de principal original.
- `primary(uid, value)` establece el valor indicado como único elemento principal de ese tipo. El elemento principal anterior se conserva como elemento normal.
- `remove(uid, value)` elimina un elemento que no sea el principal.

## Extensiones

`settings.push(customField)` añade un componente personalizado. `customField(dom, uid, profile, onSaved, open)` recibe el nodo de montaje, el ID de usuario, el perfil actual, el callback de actualización y la función para abrir una subpágina. El componente puede combinarse con [EditRow](https://webc.site/zh/ui/EditRow); tras un guardado exitoso se llama a `onSaved?.()` y se devuelve una función de desmontaje para liberar los propios listeners y recursos.

Al llamar a `open(view)` se entra en una subpágina. `view(body, setTitle, back)` monta el contenido dentro de `body`, llama a `setTitle(text)` para actualizar el título y devuelve una función de desmontaje. Se llama a `back()` al guardarse con éxito o al cancelar. Para páginas de varios niveles, puede usarse `open(view, previous)` para indicar cómo reconstruir la página anterior; si se omite, se vuelve a la página principal de ajustes.
