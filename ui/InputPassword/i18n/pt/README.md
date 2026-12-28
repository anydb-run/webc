# Caixa de entrada que permite visualizar a senha

Execute `webc add InputPassword`. O componente reutiliza o rótulo flutuante e o campo de entrada nativo do [Input](https://webc.site/zh/ui/Input). Clique no ícone de olho à direita para alternar entre mostrar e ocultar, mantendo o valor inserido e a posição do cursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nova senha', 'Insira a nova senha')
```

- `InputPassword(dom, value?, cls?)` oculta a senha por padrão e tem valor inicial vazio. O parâmetro `cls` suporta estilos como `Sm` e `Err` do [Input](https://webc.site/zh/ui/Input).
- O login usa `current-password` por padrão. Ao registrar ou redefinir uma senha, defina `input.autocomplete` como `new-password`.
- `init(label, hint?)` atualiza o rótulo e a dica de foco de uma só vez; se a dica for omitida, a dica antiga é limpa. Pode ser chamada dentro de um callback `$i18n`. O texto para leitores de tela do botão de visualização é atualizado pelo próprio componente.
- Defina `input.disabled = true` para ocultar o botão de visualização. Chame `unmount()` para limpar a senha e remover o nó e os listeners.
