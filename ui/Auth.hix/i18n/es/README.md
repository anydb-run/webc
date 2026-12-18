# Abrir automáticamente el cuadro de inicio de sesión cuando RPC requiere autenticación

Ejecuta `webc add Auth.hix` para instalar [Auth](https://webc.site/zh/ui/Auth) y el adaptador RPC. Si en todo el sitio ya se ha llamado a la [init(url) de api](https://webc.site/zh/ui/api), solo es necesario inicializar la gestión de cuentas y seleccionar el método de inicio de sesión, sin repetir la vinculación del cuadro emergente.

## Integración independiente

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valores de retorno de la interfaz de cuentas

El adaptador utiliza directamente [la interfaz de cuentas de Auth](https://webc.site/zh/ui/Auth). Al integrar los RPC generados, a continuación se muestran los resultados de cada función tras ejecutarse con éxito.

- `accountLi()` devuelve un arreglo compuesto por `[uid, name, state, method, account?, avatar?]`; si la lista está vacía, devuelve `[]`. En las cuentas de terceros, `method` es el ID de la plataforma, y el nombre de la plataforma lo traduce el frontend. El campo opcional `avatar` es la dirección del avatar.
- `loginEmail(email, password)` y `switchAccount(uid)` devuelven `[uid, name]`. El inicio de sesión por contraseña de teléfono, SMS y de terceros también utiliza este formato.
- `signout(uid)`, `signoutAll()` y `forget(uid)` devuelven `ACCEPTED` (1). Si la operación es rechazada, devuelven `REJECTED` (0); si la cuenta no está registrada al iniciar sesión, devuelven `NOT_REGISTERED` (-1). Las excepciones en la solicitud se lanzan directamente.

## Cuadro emergente de inicio de sesión y solicitud original

- `authHix()` vincula `authDialog` a RPC. Al personalizar el cuadro emergente, llama a `init(dialog)`; ambas formas devuelven una función de desvinculación.
- `dialog()` devuelve `[result, close]`. Si el inicio de sesión es exitoso, `await result` devuelve `[uid, name]`; al cerrar, devuelve `false`. `close()` solo cierra la interfaz; el inicio de sesión ya enviado continúa su ejecución.
- Al recibir `NeedSignin`, las solicitudes concurrentes comparten un único cuadro emergente. Cada solicitud sigue fallando con su estado original; tras un inicio de sesión exitoso, la lógica de negocio decide si reintentar. Si la gestión de cuentas no se ha inicializado, no se muestra el cuadro emergente.
- Al cambiar de sitio, llama a `offDialog()` para cerrar el cuadro emergente y desvincular, y a continuación llama a `offEmail()`, `offAccounts()` y `offRpc()` para liberar las demás configuraciones.
