# Cando o RPC require iniciar sesión, ábrese automaticamente a caixa de inicio de sesión

Executa `webc add Auth.hix` para instalar [Auth](https://webc.site/zh/ui/Auth) e o adaptador RPC. Cando toda a web xa chamou a [init(url) da api](https://webc.site/zh/ui/api), só cómpre inicializar a xestión de contas e escoller o método de inicio de sesión; non é necesario volver vincular a caixa de diálogo.

## Integración independente

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valores de retorno da interface de contas

O adaptador usa directamente [a interface de contas de Auth](https://webc.site/zh/ui/Auth). Ao integrar o RPC xerado, estes son os resultados de cada función cando remata con éxito.

- `accountLi()` devolve un array formado por `[uid, name, state, method, account?, avatar?]`; se a lista está baleira, devolve `[]`. Nas contas de terceiros, `method` é o ID da plataforma e o nome da plataforma tradúceo o frontend. O `avatar` opcional é o enderezo da imaxe de perfil.
- `loginEmail(email, password)` e `switchAccount(uid)` devolven `[uid, name]`. O inicio de sesión con contrasinal de móbil, SMS e de terceiros tamén usa este formato.
- `signout(uid)`, `signoutAll()` e `forget(uid)` devolven `ACCEPTED` (1). Se a operación se rexeita, devolve `REJECTED` (0); se ao iniciar sesión a conta non está rexistrada, devolve `NOT_REGISTERED` (-1). Os erros da solicitude lánzanse directamente.

## Caixa de diálogo de inicio de sesión e solicitude orixinal

- `authHix()` vincula `authDialog` ao RPC. Para unha caixa de diálogo personalizada, chámase a `init(dialog)`; ambos os métodos devolven unha función de cancelación da vinculación.
- `dialog()` devolve `[result, close]`. Cando o inicio de sesión ten éxito, `await result` obtén `[uid, name]`; ao pechar, obtén `false`. `close()` só pecha a interface; o inicio de sesión xa enviado segue a executarse.
- Ao recibir `NeedSignin`, as solicitudes simultáneas comparten unha mesma caixa de diálogo. Cada solicitude segue fallando co seu estado orixinal; tras iniciar sesión con éxito, a lóxica de negocio decide se se reintenta. Se a xestión de contas non está inicializada, non se abre ningunha caixa de diálogo.
- Ao cambiar de sitio, chámase a `offDialog()` para pechar a caixa de diálogo e cancelar a vinculación, e despois chámase a `offEmail()`, `offAccounts()` e `offRpc()` para liberar o resto das configuracións.
