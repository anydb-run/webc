# Quando o RPC exigir login, abra automaticamente a caixa de login

Execute `webc add Auth.hix` para instalar o [Auth](https://webc.site/zh/ui/Auth) e o adaptador de RPC. Se a chamada a [api.init(url)](https://webc.site/zh/ui/api) já foi feita em todo o site, basta inicializar o gerenciamento de contas e selecionar o método de login, sem necessidade de redefinir a janela pop-up.

## Integração independente

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valor de retorno da interface de contas

O adaptador utiliza diretamente a [interface de contas do Auth](https://webc.site/zh/ui/Auth). Ao integrar o RPC gerado, os resultados após o sucesso de cada função são os seguintes.

- `accountLi()` retorna um array composto por `[uid, name, state, method, account?, avatar?]`. Uma lista vazia retorna `[]`. Para contas de terceiros, `method` corresponde ao ID da plataforma, e o nome da plataforma é traduzido pelo front-end. O `avatar` opcional é o endereço do avatar.
- `loginEmail(email, password)` e `switchAccount(uid)` retornam `[uid, name]`. O login por senha do celular, por SMS e por terceiros também utiliza esse formato.
- `signout(uid)`, `signoutAll()` e `forget(uid)` retornam `ACCEPTED` (1). Se a operação for recusada, retorna `REJECTED` (0); se a conta não estiver registrada durante o login, retorna `NOT_REGISTERED` (-1). Exceções na requisição são lançadas diretamente.

## Janela pop-up de login e requisição original

- `authHix()` vincula `authDialog` ao RPC. Ao personalizar a janela pop-up, chame `init(dialog)`. Ambos os métodos retornam uma função de desvinculação.
- `dialog()` retorna `[result, close]`. Após o login bem-sucedido, `await result` fornece `[uid, name]`; ao fechar, retorna `false`. `close()` apenas fecha a interface; o login já enviado continua sendo executado.
- Ao receber `NeedSignin`, requisições simultâneas compartilham uma única janela pop-up. Cada requisição ainda falha com seu estado original; após o login bem-sucedido, a lógica de negócio decide se deve tentar novamente. Se o gerenciamento de contas não estiver inicializado, nenhuma janela pop-up é exibida.
- Ao trocar de site, chame `offDialog()` para fechar a janela pop-up e desvincular o login; em seguida, chame `offEmail()`, `offAccounts()` e `offRpc()` para liberar as demais configurações.
