# Plugin de login por celular e SMS

Plugin independente de canal para celular voltado para o [Auth](../Auth/), que injeta, conforme necessário, o login por SMS, login por senha do celular, envio de código de verificação, redefinição de senha e callback de registro.

## Uso

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Os parâmetros são passados por posição: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Ao habilitar simultaneamente o login por senha do celular e o login por SMS, a aba superior carregará dinamicamente o [DropChoice](../DropChoice/) para permitir a alternância entre os métodos.
- Se apenas um dos métodos for habilitado, o `DropChoice` não será carregado.
- O [InputPhone](../InputPhone/) só é carregado sob demanda por meio de `import` dinâmico quando o formulário de celular é aberto.
