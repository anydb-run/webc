# Caixa de entrada onde se pode ver a contrasinal

Executa `webc add InputPassword`. O compoñente reutiliza a etiqueta flotante e a caixa de entrada nativa de [Input](https://webc.site/zh/ui/Input). Prema o ícono do ollo da dereita para alternar entre mostrar e ocultar, conservando o valor introducido e a posición do cursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nova contrasinal', 'Introduza a nova contrasinal')
```

- `InputPassword(dom, value?, cls?)` oculta a contrasinal por defecto e ten un valor inicial baleiro. `cls` admite estilos de [Input](https://webc.site/zh/ui/Input) como `Sm` e `Err`.
- O inicio de sesión utiliza por defecto `current-password`. Ao rexistrarse ou restablecer a contrasinal, estableza `input.autocomplete` en `new-password`.
- `init(label, hint?)` actualiza á vez a etiqueta e a pista de enfoque; se se omite a pista, elimínase a anterior. Pódese chamar desde un retorno de chamada de `$i18n`. O compoñente actualiza por si mesmo o texto de lectura para lectores de pantalla do botón de visualización.
- Cando se establece `input.disabled = true`, ocúltase o botón de visualización. Chamar a `unmount()` limpa a contrasinal e elimina o nodo e os escoitadores.
