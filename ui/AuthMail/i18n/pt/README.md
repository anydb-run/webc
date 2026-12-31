# Plugin de login e registro por e-mail

Plugin independente de canal de e-mail para o [Auth](../Auth/), que injeta sob demanda o login com senha de e-mail, envio de código de verificação, redefinição de senha e callback de registro.

## Uso

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Os parâmetros são passados por posição: `(login, send?, reset?, signup?)`.
- Se `send` ou `signup` forem omitidos, a opção de registro será ocultada; se `login`, `send` ou `reset` forem omitidos, a opção de redefinição de senha será ocultada.
- O componente de campo de entrada de e-mail [Input](../Input/) é carregado sob demanda por meio de `import` dinâmico somente quando o formulário de e-mail é aberto.
- Chamar `off()` a qualquer momento desinscreve o plugin, e a interface do Auth atualizará a barra de navegação e as opções de registro/redefinição em tempo real.
