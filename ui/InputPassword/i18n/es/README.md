# Cuadro de entrada donde se puede ver la contraseña

Ejecuta `webc add InputPassword`. El componente reutiliza la etiqueta flotante y el cuadro de entrada nativo de [Input](https://webc.site/zh/ui/Input). Haz clic en el icono del ojo a la derecha para mostrar u ocultar la contraseña, conservando el valor introducido y la posición del cursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nueva contraseña', 'Introduce la nueva contraseña')
```

- `InputPassword(dom, value?, cls?)` oculta la contraseña por defecto y su valor inicial está vacío. `cls` admite estilos como `Sm`, `Err` de [Input](https://webc.site/zh/ui/Input).
- El inicio de sesión utiliza por defecto `current-password`. Al registrarse o restablecer una contraseña, establece `input.autocomplete` en `new-password`.
- `init(label, hint?)` actualiza simultáneamente la etiqueta y el mensaje de enfoque; si se omite el mensaje, se elimina el anterior. Puede llamarse dentro de un callback de `$i18n`. El componente actualiza por sí solo el texto de lectura del botón de visualización para lectores de pantalla.
- Al establecer `input.disabled = true`, se oculta el botón de visualización. Al llamar a `unmount()`, se borra la contraseña y se eliminan el nodo y los escuchadores.
