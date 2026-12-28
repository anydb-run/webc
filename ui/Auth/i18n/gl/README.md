# Acceso, rexistro e conmutación entre contas múltiples

Executa `webc add Auth`; se precisas a páxina de configuración integrada, executa tamén `webc add UserConf`. Primeiro vincula a interface de xestión de contas e despois escolla cales das formas de acceso quer abrir. O correo con contrasinal, a contrasinal de móbil, os SMS e a autorización de terceiros poden activarse de forma independente.

O estado da conta pode subscribirse de forma independente. O formulario e a lista de contas só se cargan ao abrir o cadro de acceso ou montar a vista integrada; durante a espera móstrase `Load`. Despois de pechar a xanela emerxente, os módulos que cheguen con atraso non se montarán.

## Inicialización da xestión de contas

Os primeiros cinco parámetros de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` son funcións proporcionadas pola aplicación. No exemplo, `initSettings` é o `init` de [UserConf](https://webc.site/zh/ui/UserConf). O sexto parámetro é a función de montaxe da páxina de configuración; se se omite, escóndese a entrada de configuración. O sétimo parámetro é o enderezo Markdown do acordo de usuario. Se só se precisa o acordo, pasa `undefined` no sexto lugar.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Configuración da conta

Os menús de operacións tanto da conta actual como das outras contas xa iniciadas poden mostrar «Configuración». Ao facer clic, ábrese o perfil da conta escollida na mesma xanela emerxente, preservando a identidade de sesión actual. O botón superior esquerdo volve á lista; o botón de pechar na parte inferior remata a xanela emerxente. As contas xa pechadas non teñen entrada de configuración.

`settings(dom, uid, refresh, onBack)` móntase segundo o ID de usuario e devolve a función de desmontaxe. A páxina de configuración personalizada chama a `onBack()` para volver á lista de contas. Despois de gardar o perfil con éxito, chama a `refresh()` para actualizar a lista de contas. Con [UserConf](https://webc.site/zh/ui/UserConf) pódense engadir, en orde, o avatar, o nome de usuario, varios correos, varios números de móbil, a contrasinal e campos personalizados. Na demo úsase o código de verificación `123456` e a contrasinal orixinal é `demo`. As modificacións só se conservan na páxina actual.

## Que devolve un acceso con éxito

Despois dun acceso con éxito por correo con contrasinal, móbil con contrasinal, código SMS ou terceiros, todos devolven `[uid, name]`. O rexistro seguido de acceso e a conmutación de conta tamén devolven estes dous valores. `uid` é un ID de usuario enteiro positivo asignado polo servidor, e `name` é o apelido como cadea. A interface mostra o apelido, e as operacións de conta usan sempre `uid`.

- `loginEmail(email, password)` devolve `[1, 'Mira']` en caso de éxito.
- `loginPhone(phone, password)` e `loginSms(phone, code)` devolven ambos `[4, 'Noah']` cando se inician sesión na mesma conta.
- `authorize(type_id, uid)` devolve, por exemplo, `[1042, '林夏']` cando a autorización de WeChat ten éxito.

O anterior son datos de demostración. Todas as funcións de callback do servidor poden devolver o resultado directamente ou un `Promise` que se resolva nese resultado. Cando o acceso ten éxito, o servidor xa debería ter establecido a sesión; a seguinte consulta de `accountLi()` lerá o mesmo `uid` e `name`, e o estado desa liña será `CURRENT`.

## Que devolve a lista de contas

`accountLi()` devolve un array de liñas de contas, cada liña co formato `[uid, name, state, method, account?, avatar?]`. Se non hai rexistros, devólvese `[]`. Se a consulta falla, lánzase un erro e a interface ofrece reintentar.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` e `name` coinciden co resultado do acceso. Unha liña por usuario. Cando un mesmo número de móbil pasa de contrasinal a acceso por SMS, actualízase o `method` da liña orixinal.
- `state` indica o estado da conta. `CURRENT` (2) é a conta actual, `SIGNIN` (1) son outras contas xa iniciadas, `EXITED` (0) son contas pechadas. No máis dunha liña é a conta actual.
- `method` é o código numérico da forma de acceso. Correo: `EMAIL` (1), contrasinal de móbil: `PHONE` (5), SMS: `SMS` (4). No acceso de terceiros, insírese directamente o ID da plataforma de `setProvider`.
- `account` é a cadea co correo electrónico ou número de móbil, usada para a mostra na lista e o preenchemento ao reiniciar sesión. Os números de móbil conservan o código de área e os zeros iniciais. Cando a conta coincide co apelido, só se mostra unha vez.
- `avatar` é un enderezo de imaxe opcional de [avatar](https://webc.site/zh/ui/Avatar). Cando unha conta de terceiros ten avatar, a quinta columna móstrase como cadea baleira; sen avatar, pode rematarse na cuarta columna. Se non se pasa o enderezo ou a carga falla, non se mostra o avatar, a letra inicial do apelido nin unha imaxe de substitución. O avatar sitúase ao final da liña; os avatares das contas pechadas móstranse en gris.

En `[1042, '林夏', CURRENT, 15]`, `1042` identifica o usuario e `15` identifica WeChat. O backend só devolve o ID da plataforma; a lista e o botón de inicio de sesión comparten o nome da plataforma de `setProvider`, que se mostra como «WeChat» en chinés e «WeChat» en inglés. A interface non mostra o ID do usuario nin o ID da plataforma.

## Conmutar, pechar sesión e eliminar

- `switchAccount(uid)` cambia a unha conta xa iniciada ou á conta actual; en caso de éxito devolve `[uid, name]`.
- `signout(uid)` pecha a sesión dunha conta; en caso de éxito devolve `ACCEPTED`, conserva a liña e cambia o estado a `EXITED`.
- `signoutAll()` pecha a sesión de todas as contas deste equipo; en caso de éxito devolve `ACCEPTED` e conserva todos os rexistros.
- `forget(uid)` elimina do servidor o rexistro de visualización da conta pechada na lista local; en caso de éxito devolve `ACCEPTED`. O usuario pode volver iniciar sesión.

O valor de `ACCEPTED` é `1`. Cando as anteriores operacións son rexeitadas, devólvese `REJECTED` (0); ante unha excepción na solicitude, lánzase un erro. Durante a operación, o botón mostra a animación [Load](https://webc.site/zh/ui/Load) no seu lugar. Despois dun éxito, vólvese consultar a lista; nun fallo, permítese reintentar.

Pechar a xanela emerxente só remata a espera da interface. As operacións xa enviadas de acceso, rexistro, restablecemento da contrasinal, conmutación, peche e eliminación continúan a executarse. Despois dun cambio de sesión con éxito, Auth actualiza as listas de contas aínda en subscripción e notifica as outras pestanas. Só a función de callback `send` do envío de códigos de verificación recibe un `AbortSignal`.

## Activar as formas de acceso segundo a necesidade

Cada canle configúrase unha soa vez. Se a validación de inicio de sesión falla, devólvese `REJECTED` (0); se a conta non está rexistrada, devólvese `NOT_REGISTERED` (-1); se se produce unha excepción na solicitude, lánzase un erro. Todas as constantes impórtanse desde `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` activa o inicio de sesión con correo electrónico e contrasinal.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configura de forma unificada o inicio de sesión por SMS e por contrasinal de móbil.
- Se só se usa o contrasinal de móbil, pódese chamar a `setSms(undefined, loginPhone)`. Se só se usa SMS, pódese chamar a `setSms(loginSms, undefined, sendSms)`. A páxina de inicio de sesión emprega [TabLine](https://webc.site/zh/ui/TabLine) para cambiar de canle. Cando están activas as dúas formas de inicio de sesión con móbil, cámbiase mediante [DropChoice](https://webc.site/zh/ui/DropChoice), situado xunto a «Inicio de sesión por móbil». O título mantense inalterado e a frecha indica o modo actual. Consérvase o número de móbil e bórranse o contrasinal e o código de verificación.
- Volver a configurar substitúe a canle enteira. Chamar a `offEmail()`, `offSms()` ou `offProvider()` cancela, respectivamente, o conxunto completo de devolucións de chamada.

## Códigos de área de móbil

O inicio de sesión por contrasinal de móbil, o inicio de sesión por SMS, o rexistro e o restablecemento do contrasinal comparten [InputPhone](https://webc.site/zh/ui/InputPhone). Pódense introducir un código de área, un nome de rexión ou un código rexional de dous díxitos para filtrar, ou ben pegar un número completo no campo do número de móbil. Ao cambiar de método de inicio de sesión ou de idioma da interface, consérvanse o número e o código de área xa introducidos.

Auth chama a `setName('auth')` e garda o último número de móbil, o código de área e a rexión introducidos no localStorage local, en `webc:phone:auth`. Sincronízase entre pestañas da mesma orixe, pero non se gardan contrasinais nin códigos de verificación. Ao volver a iniciar sesión cunha conta específica, introdúcese prioritariamente esa conta. Se non hai rexistro, infírese o código de área predeterminado segundo o idioma actual da interface. Ao borrar o número de móbil, consérvase o código de área. Outras persoas que usen o mesmo dispositivo tamén poden ver os números gardados.

Todas as devolucións de chamada de móbil reciben unha cadea co signo máis e o código de área. Por exemplo, se se escolle +86 e se introduce `13800000000`, ao enviar chámase a `sendSms(SMS, '+8613800000000', signal)`; ao verificar, chámase a `loginSms('+8613800000000', '123456')`. A lista de contas tamén se completa con este formato. Ao cambiar de código de área, bórrase o código de verificación; ao volver ao número anterior, pódese continuar coa conta atrás de reenvío orixinal.

## Rexistro e restablecemento do contrasinal

O correo electrónico e o móbil comparten o seguinte formato de devolucións de chamada. `account` é o correo electrónico ou o número de móbil da canle actual, e `code` é a cadea do código de verificación, conservando os ceros iniciais. Se a verificación falla, devólvese `REJECTED`; se se produce unha excepción na solicitude, lánzase un erro.

- `send(kind, account, signal)` devolve, en caso de éxito, os segundos que faltan ata a seguinte vez que se permita enviar. Na demostración devólvese `60` por defecto; na integración definitiva, tomase como referencia o valor en segundos devolto polo servidor. `kind` pode ser `SMS` (4) para inicio de sesión por SMS, `SIGNUP` (2) para rexistro ou `RESET` (3) para restablecemento do contrasinal. [InputCode](https://webc.site/zh/ui/InputCode) realiza unha conta atrás independente para cada finalidade, canle e conta; o botón de envío queda desactivado durante o envío e durante a conta atrás.
- `reset(account, newPassword, code)` devolve `ACCEPTED` en caso de éxito. Esta canle require configurar simultaneamente o envío de códigos de verificación e o inicio de sesión por contrasinal. Ao completarse con éxito, vólvese á páxina de inicio de sesión por contrasinal desa canle.
- `signup(account, name, password, code)` rexistra e inicia sesión; en caso de éxito, devolve `[uid, name]`. Esta canle require configurar o envío de códigos de verificación. Se ao iniciar sesión se devolve `NOT_REGISTERED`, pódese acceder ao fluxo de rexistro. Se só se activa o rexistro, pódese chamar a `setEmail(loginEmail, send, undefined, signup)`.
- Ao facer clic en rexistro ou restablecer o contrasinal, a entrada dispónse segundo as canles dispoñibles para esa operación. Se ambas son compatibles, escóllese primeiro o número de móbil ou o correo electrónico; se só hai unha, introdúzese directamente; se non hai canles dispoñibles, ocúltase a entrada. Ao volver á páxina de selección, consérvanse por separado o correo electrónico e o número de móbil. O campo de contrasinal reutiliza [InputPassword](https://webc.site/zh/ui/InputPassword).
- Cando se proporciona `agreementUrl`, amósase «Acordo de usuario» debaixo do botón de rexistro. Ao facer clic, ábrese o documento mediante [BoxMd](https://webc.site/zh/ui/BoxMd), e `$LANG` na dirección substitúese polo idioma actual. Ao pechar o acordo, consérvanse o formulario orixinal e a conta atrás do código de verificación. Se se omite a dirección, ocúltase toda a liña.

## Inicio de sesión con provedores externos

`setProvider(authorize, provider_li)` mostra as plataformas segundo a orde da lista. A devolución de chamada de autorización é `authorize(type_id, uid)`.

- Ao facer clic no botón dunha plataforma, `uid` é `0`. Ao volver a autorizar desde unha conta xa pechada, pásase o ID de usuario numérico da liña correspondente para distinguir varias contas na mesma plataforma.
- Se a autorización se completa con éxito, devólvese `[uid, name]`. Por exemplo, despois de que o usuario «Lin Xia» inicie sesión con WeChat, a liña principal mostra «Lin Xia» e a liña secundaria mostra «WeChat».
- Se o usuario cancela a autorización, simplemente faise `return` ou devólvese `null`. A xanela emerxente mantén a páxina orixinal, o contido introducido e a mensaxe anterior, e pódese volver intentalo. Só se devolve explicitamente `NOT_REGISTERED` para acceder ao fluxo de rexistro segundo a configuración.
- O ID de tipo da plataforma debe coincidir con `method` nos rexistros de contas do servidor; debe ser un enteiro positivo, sen repeticións entre plataformas e evitando os valores do `1` ao `5`.

```js
const offProvider = setProvider(authorize, [
  ['Conta de empresa', 'CompanyLogin', 21],
  ['Socio', 'PartnerLogin', 22]
])
```

Cada liña é `[Nome mostrado, clase CSS, ID de tipo]`. O icono emprega unha imaxe de fondo SVG. A mesma clase aplícase tanto ao botón integrado en [DropBar](https://webc.site/zh/ui/DropBar) como ao panel emerxente de [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` Ofrece unha lista de exemplo de nove plataformas e importa os estilos correspondentes. Pódese seleccionar, ordenar e modificar os ID de tipo segundo o negocio. Para unha personalización total, só é necesario importar `setProvider` e proporcionar os propios estilos.

## Sesión e sincronización

- `onAuth(renderUser, showError?)` consulta a conta na primeira subscrición e, despois, pasa o ID do usuario actual e a lista a `renderUser(uid, rows)`. Cando non haxa conta actual, o ID é `0`. Se a consulta falla, só se chama a `showError(error)`. Ningunha das dúas funcións de retorno debe devolver un valor.
- `setBroadcast('app:auth')` activa a sincronización entre pestanas da mesma orixe. O canal só envía notificacións de actualización; cada páxina consulta a súa conta. Cando a aplicación modifica a sesión noutro lugar, chámase a `await authRefresh()`. Agarda a que remate a actualización actual, e a lista entrégase mediante `onAuth`.
- `init`, `onAuth` e cada `setXxx` devolven unha función de limpeza independente. Ao saír da páxina, chámase a `offWatch()` para cancelar a subscrición. Ao cambiar de aplicación, chámase a `offAccounts()`, `offEmail()` e outras para liberar a configuración.
- Cando se necesiten instancias de inicio de sesión illadas, úsanse as exportacións nomeadas `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` devolve o array de callbacks para ese canal, `providerLi()` devolve `[função de autorización, lista de plataformas]`, `renderAvatar` renderiza o avatar da conta e `phone_name` é o nome do borrador do número de teléfono. Devolve unha instancia independente `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; a exportación por defecto do módulo comparte a instancia de nivel de aplicación con `setEmail`, `setSms` e `setProvider`.

## Ventás emerxentes e integracións

`authOpen(dom?)` está vinculada a [Box](https://webc.site/zh/ui/Box) e, por defecto, móntase no nodo raíz da páxina. Se o inicio de sesión ou o cambio se completan con éxito, devolve `[uid, name]`; se se pecha, se cancela ou aínda non se inicializou, devolve `false`. Ao pecharse, recupera o foco. Cando sexa necesario pechar a ventá emerxente ao desmontar a páxina, pódese chamar a `const [result, close] = authDialog(dom)` e usar `await result` para obter o mesmo resultado.

Para integracións, úsase a exportación por defecto `Auth`. Chámase a `const unmount = Auth(dom, onDone)` para montala; se se completa con éxito, execútase o callback opcional `onDone([uid, name])`. Ao saír da páxina, chámase a `unmount()`.

## Contas e contrasinais de demostración

A demostración non se conecta a ningún servizo real; non introduzas contrasinais reais. Fai clic en «Restablecer demostración» para restaurar as contas iniciais.

- Mira · `mira@example.com` · Contraseña `demo` · Conta actual
- Kai · `kai@example.com` · Contraseña `demo` · Xa iniciou sesión; fai clic para cambiar
- Alex · `demo@example.com` · Contraseña `demo` · Xa pechou a sesión; fai clic para volver iniciar sesión
- Na páxina de inicio de sesión por correo electrónico, introduce `new@example.com` e calquera contrasinal de demostración. Despois de envialo, selecciona «Rexistrarse por correo electrónico»; o enderezo de correo xa estará completado e poderás definir o alcume e a contrasinal. Para o inicio de sesión por teléfono, selecciona +86 e introduce `13800000000` coa contrasinal `demo`. Tamén podes cambiar ao inicio de sesión por SMS. O código de verificación de demostración para rexistro, restablecemento da contrasinal e inicio de sesión por SMS é sempre `123456`. Mentres se envía, só se mostra unha animación de carga; durante o envío e durante a conta atrás de 60 segundos para reenviar, o botón de envío permanece desactivado. Unha vez enviado correctamente, o botón mostra «Código de verificación enviado» e os segundos restantes, e o campo de entrada pode seguir completándose.
- O inicio de sesión con contas de terceiros ofrece Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab e Facebook. Fai clic na frecha do menú despregable para probar máis métodos de inicio de sesión. O usuario de demostración de WeChat é «Lin Xia». Cambiar o idioma só modifica o nome que se mostra da plataforma. Todas as autorizacións son simulacións locais.

## Sincronización entre varias pestanas

Abre dúas páxinas de demostración no mesmo navegador e abre a lista de contas en cada unha. Na primeira páxina, cambia a Kai; na segunda, a conta actual sincronizarase e situarase no primeiro lugar. Proba tamén a pechar a sesión ou a eliminar unha conta. Os formularios de inicio de sesión e rexistro que se estean completando conservarán os datos introducidos.

A demostración simula o backend mediante o almacenamento local da mesma orixe. A lista de contas só comparte o ID numérico, o estado de inicio de sesión e o método de inicio de sesión. O número de teléfono utilízase por separado mediante `webc:phone:auth-demo`; fai clic en «Restablecer demostración» para botalo. O alcume e a contrasinal só se gardan na memoria da páxina actual; noutras páxinas, as contas creadas polo usuario aparecerán como «usuario de demostración». Nunha integración real, configúrase o canal de difusión con `setBroadcast`.

## Inicio de sesión e xestión de contas

- A conta actual aparece sempre en primeiro lugar. Fai clic na fila da conta ou na frecha cara á dereita para acceder a ela. Fai clic nunha conta da que xa se pechou a sesión para volver iniciar sesión.
- Nas versións de escritorio, ao pasar o cursor sobre unha fila de conta ou ao seleccionala co teclado, os botóns de acción móstranse xunto ao avatar. Nos dispositivos táctiles, os botóns de acción permanecen sempre visibles. Fai clic no triángulo despregable situado á dereita da conta e selecciona «Pechaar sesión» para pechar a sesión desa conta. Fai clic no icono do lixo para eliminar o rexistro visual das contas das que xa se pechou a sesión.
- «Pechaar todas as sesións», situado á dereita na parte inferior da lista, pecha todas as contas deste dispositivo, pero conserva os rexistros. Despois de pechar todas as sesións, só se mostra «Engadir conta».
- Cando hai moitas contas, a lista ocupa como máximo o 40 % da altura da pantalla. Pódese percorrer coa roda do rato, con xestos táctiles ou arrastrando a barra de desprazamento.
- Fai clic en «Engadir conta» á esquerda para acceder ao formulario de inicio de sesión, e fai clic na frecha de retroceso situada no canto superior esquerdo para volver á lista de contas. Cando haxa dúas formas de rexistrarse ou restablecer a contrasinal, a frecha de retroceso do formulario volverá primeiro á páxina de selección e despois ao método de inicio de sesión orixinal. Ao pasar do inicio de sesión por SMS ao rexistro, ao volver conservarase o número de teléfono e limparase o código de verificación.
- Os botóns de inicio de sesión de terceiros organízanse nunha liña segundo a dispoñibilidade de espazo. Se non hai espazo suficiente, fai clic en «Máis métodos de inicio de sesión» para abrir o panel de iconas, selecciona a plataforma coas teclas de dirección e preme Intro para iniciar sesión.
- O inicio de sesión por correo electrónico e por teléfono móbil pode alternarse. Ao cambiar, consérvanse o correo electrónico e o número de teléfono, e bórranse a contrasinal e o código de verificación. Unha vez restablecida correctamente a contrasinal, vólvese á pantalla de inicio de sesión con contrasinal do canal correspondente.
