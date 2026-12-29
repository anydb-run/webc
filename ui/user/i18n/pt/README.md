# Estado de login e registro de plugins

`user` é uma infraestrutura de script pura, sem interface nem estilos, para [Auth](../Auth/) e os componentes de login plugáveis ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) compartilharem estado da conta, difusão entre abas e constantes de protocolo.

## Estado global e interface de sessão

- `USER_ID`: ID do usuário atualmente logado; é `0` quando não logado
- `USER`: array da linha do usuário atual `[uid, name, state, via, account?, avatar?]`; é `null` quando não logado
- `USER_LI`: instantâneo da lista de contas local
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: vincula a interface de back-end da conta
- `onAuth(renderUser, showError?)`: assina alterações da conta; a primeira assinatura dispara uma consulta imediata e reproduz o instantâneo mais recente
- `authRefresh()`: atualiza o instantâneo da conta atual e notifica as abas da mesma origem
- `setBroadcast(name)`: ativa ou desativa a notificação de invalidação entre abas via `BroadcastChannel`
- `use(...plugin_li)`: registra ou substitui um plugin pelo ID, retornando uma função de limpeza que desregistra apenas a própria chamada de registro
- `pluginLi()` / `onPlugin(fn)`: lê ou assina a lista atual de plugins registrados
- `sessionNew(onState?)`: cria uma instância de sessão e registro de plugins totalmente isolada, para uso em demonstrações e cenários de múltiplas instâncias

## Constantes de protocolo

Todos os códigos de status, números de modo e constantes de índice de array são importados de `./ui/user/_.js`, usando comunicação por tuplas de arrays puras, sem interfaces de objeto:

- Resultados e status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Números de modo e plugin: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Tipos de plugin: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Índices da linha de conta: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
