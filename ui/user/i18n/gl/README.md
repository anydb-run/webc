# Estado de inicio de sesión e rexistro de complementos

`user` é unha infraestrutura de script pura, sen interface nin estilos, compartida por [Auth](../Auth/) e os compoñentes enchufables de inicio de sesión ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) para compartir o estado da conta, a difusión entre pestanas e as constantes de protocolo.

## Estado global e interface de sesión

- `USER_ID`: ID do usuario actual; se non hai sesión iniciada, é `0`
- `USER`: matriz coa información do usuario actual `[uid, name, state, via, account?, avatar?]`; se non hai sesión iniciada, é `null`
- `USER_LI`: instantánea da lista de contas locais
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: enlaza coa interface de backend da conta
- `onAuth(renderUser, showError?)`: súbase aos cambios na conta; a primeira subscrición activa de inmediato a consulta e reproduce a instantánea máis recente
- `authRefresh()`: actualiza a instantánea da conta actual e notifica as pestanas da mesma orixe
- `setBroadcast(name)`: activa ou desactiva as notificacións de invalidación entre pestanas mediante `BroadcastChannel`
- `use(...plugin_li)`: rexistra ou substitúe un complemento segundo o seu ID; devolve unha función de limpeza que só cancela ese rexistro
- `pluginLi()` / `onPlugin(fn)`: le ou súbase á lista actual de complementos rexistrados
- `sessionNew(onState?)`: crea unha instancia de sesión e de rexistro de complementos completamente illada, destinada a demostracións e escenarios con múltiples instancias

## Constantes de protocolo

Todos os códigos de estado, identificadores de modo e índices de matriz impórtanse de maneira unificada desde `./ui/user/_.js`; a comunicación é mediante tuplas de arrays puras, sen interfaces de obxectos:

- Resultados e estados: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Modos e identificadores de complementos: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Tipos de complementos: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Índices da fila da conta: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
