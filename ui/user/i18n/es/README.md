# Estado de inicio de sesión y registro de complementos

`user` es una infraestructura de script pura, sin interfaz ni estilos, compartida por [Auth](../Auth/) y los componentes de inicio de sesión enlazables ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) para el estado de la cuenta, la difusión entre pestañas y las constantes del protocolo.

## Estado global e interfaz de sesión

- `USER_ID`: ID del usuario actualmente conectado; es `0` si no hay sesión iniciada
- `USER`: Arreglo con la información del usuario actual `[uid, name, state, via, account?, avatar?]`; es `null` si no hay sesión iniciada
- `USER_LI`: Instantánea de la lista de cuentas locales
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Enlaza la interfaz del backend para la gestión de cuentas
- `onAuth(renderUser, showError?)`: Suscripción a los cambios de cuenta; la primera suscripción activa de inmediato la consulta y reproduce la instantánea más reciente
- `authRefresh()`: Actualiza la instantánea de la cuenta actual y notifica a las pestañas del mismo origen
- `setBroadcast(name)`: Activa o desactiva las notificaciones de invalidación entre pestañas mediante `BroadcastChannel`
- `use(...plugin_li)`: Registra o reemplaza un complemento según su ID; devuelve una función de limpieza que solo revoca ese registro particular
- `pluginLi()` / `onPlugin(fn)`: Lee o suscribe a la lista actual de complementos registrados
- `sessionNew(onState?)`: Crea una instancia de sesión y de registro de complementos completamente aislada, destinada a demostraciones y escenarios con múltiples instancias

## Constantes del protocolo

Todas las constantes de códigos de estado, números de modo e índices de arreglos se importan de forma unificada desde `./ui/user/_.js`; se utiliza comunicación mediante tuplas de arreglos puros, sin interfaces de objetos:

- Resultados y estados: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Números de modo y de complemento: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Tipos de complemento: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Índices de la fila de cuenta: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
