# Inicio de sesión, registro y cambio entre varias cuentas

Ejecuta `webc add Auth` y, si necesitas una página de configuración integrada, ejecuta también `webc add UserConf`. Primero vincula la interfaz de gestión de cuentas y luego selecciona qué métodos de inicio de sesión habilitar. El correo electrónico, la contraseña del teléfono, el SMS y la autorización de terceros pueden activarse de forma independiente.

El estado de las cuentas se puede suscribir de forma independiente. El formulario y la lista de cuentas solo se cargan al abrir el cuadro de inicio de sesión o al montar una vista incrustada; durante la espera se muestra `Load`. Tras cerrar el panel emergente, los módulos que lleguen tarde no se montarán.

## Inicialización de la gestión de cuentas

Los cinco primeros parámetros de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` son funciones proporcionadas por la aplicación. En el ejemplo, `initSettings` es la función `init` de [UserConf](https://webc.site/zh/ui/UserConf). El sexto parámetro es la función para montar la página de configuración; si se omite, se oculta el acceso a la configuración. El séptimo parámetro es la dirección Markdown del acuerdo de usuario. Si solo se necesita el acuerdo, pasa `undefined` como sexto argumento.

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

## Configuración de la cuenta

Tanto el menú de acciones de la cuenta actual como el de las demás cuentas con sesión iniciada pueden mostrar «Configuración». Al hacer clic, se abre en el mismo panel emergente la información de la cuenta seleccionada, manteniendo la identidad actualmente iniciada. En la esquina superior izquierda se vuelve a la lista, y el botón de cierre inferior finaliza el panel emergente. Las cuentas cerradas no disponen de acceso a la configuración.

`settings(dom, uid, refresh, onBack)` monta la configuración según el ID de usuario y devuelve una función para desmontarla. Una página de configuración personalizada debe llamar a `onBack()` para volver a la lista de cuentas. Tras guardar correctamente los datos, llama a `refresh()` para actualizar la lista de cuentas. Con [UserConf](https://webc.site/zh/ui/UserConf) se pueden añadir, en orden, el avatar, el nombre de usuario, varios correos electrónicos, varios números de teléfono, la contraseña y campos personalizados. En la demostración se utiliza el código de verificación `123456` y la contraseña original es `demo`. Los cambios solo se conservan en la página actual.

## Qué se devuelve tras un inicio de sesión correcto

Tras iniciar sesión correctamente con correo electrónico y contraseña, contraseña del teléfono, código de verificación por SMS o un servicio de terceros, se devuelve `[uid, name]`. El registro seguido del inicio de sesión y el cambio de cuenta también devuelven estos dos valores. `uid` es un ID de usuario entero positivo asignado por el servidor, y `name` es una cadena con el apodo. La interfaz muestra el apodo, pero las operaciones sobre la cuenta siempre utilizan `uid`.

- `loginEmail(email, password)` devuelve `[1, 'Mira']` cuando tiene éxito.
- `loginPhone(phone, password)` y `loginSms(phone, code)` devuelven `[4, 'Noah']` cuando inician sesión en la misma cuenta.
- `authorize(type_id, uid)` devuelve, por ejemplo, `[1042, '林夏']` cuando la autorización mediante WeChat tiene éxito.

Estos son datos de demostración. Todas las devoluciones de llamada del backend pueden devolver directamente el resultado o un Promise que se resuelva en dicho resultado. Cuando el inicio de sesión tiene éxito, el servidor ya debe haber establecido la sesión; la siguiente consulta a `accountLi()` podrá leer los mismos `uid` y `name`, y el estado de esa fila será `CURRENT`.

## Qué devuelve la lista de cuentas

`accountLi()` devuelve un array de filas de cuentas, cada una con el formato `[uid, name, state, method, account?, avatar?]`. Si no hay registros, devuelve `[]`. Si la consulta falla, lanza un error y la interfaz ofrece la posibilidad de reintentar.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` y `name` coinciden con los del resultado del inicio de sesión. Cada usuario ocupa una fila. Cuando un mismo número de teléfono cambia del inicio de sesión con contraseña al de SMS, se actualiza el `method` de la fila original.
- `state` indica el estado de la cuenta. `CURRENT` (2) corresponde a la cuenta actual, `SIGNIN` (1) a otras cuentas con sesión iniciada y `EXITED` (0) a cuentas cerradas. Como máximo, una fila puede ser la cuenta actual.
- `method` es un número que identifica el método de inicio de sesión. El correo electrónico es `EMAIL` (1), la contraseña del teléfono es `PHONE` (5) y el SMS es `SMS` (4). Para el inicio de sesión de terceros, se introduce directamente el ID de plataforma de `setProvider`.
- `account` es una cadena con el correo electrónico o el número de teléfono, que se muestra en la lista y se rellena al volver a iniciar sesión. En los números de teléfono se conservan el prefijo nacional y el cero inicial. Cuando la cuenta y el apodo son iguales, solo se muestra una vez.
- `avatar` es una dirección opcional de la imagen del [avatar](https://webc.site/zh/ui/Avatar). Cuando una cuenta de terceros tiene avatar, la quinta columna se deja como cadena vacía; si no lo tiene, la fila puede terminar directamente en la cuarta columna. Si no se proporciona una dirección o la carga falla, no se muestra el avatar, ni el primer carácter del apodo, ni una imagen de marcador de posición. El avatar aparece al final de la fila y, en las cuentas cerradas, se muestra en gris.

En `[1042, '林夏', CURRENT, 15]`, `1042` identifica al usuario y `15` identifica a WeChat. El backend solo devuelve el ID de la plataforma; la lista y el botón de inicio de sesión comparten el nombre de la plataforma de `setProvider`, que se muestra como «WeChat» en chino y «WeChat» en inglés. La interfaz no muestra el ID del usuario ni el ID de la plataforma.

## Cambio, cierre y eliminación

- `switchAccount(uid)` cambia a una cuenta con sesión iniciada o accede a la cuenta actual; si tiene éxito, devuelve `[uid, name]`.
- `signout(uid)` cierra una cuenta; si tiene éxito, devuelve `ACCEPTED` y mantiene la fila, cambiando su estado a `EXITED`.
- `signoutAll()` cierra todas las cuentas de este dispositivo; si tiene éxito, devuelve `ACCEPTED` y conserva todos los registros.
- `forget(uid)` elimina del servidor el registro de visualización de una cuenta cerrada en la lista local; si tiene éxito, devuelve `ACCEPTED`. El usuario podrá volver a iniciar sesión.

El valor de `ACCEPTED` es `1`. Si alguna de estas operaciones se rechaza, se devuelve `REJECTED` (0); si se produce una excepción en la solicitud, se lanza un error. Durante la operación, el botón muestra en su lugar la animación [Load](https://webc.site/zh/ui/Load). Tras el éxito, se vuelve a consultar la lista; si falla, se permite reintentar.

Cerrar el panel emergente solo finaliza la espera en la interfaz. Las operaciones de inicio de sesión, registro, restablecimiento de contraseña, cambio, cierre y eliminación ya enviadas continuarán ejecutándose. Una vez que los cambios en la sesión se apliquen correctamente, Auth actualizará las listas de cuentas que sigan suscritas y notificará a las demás pestañas. Solo la devolución de llamada `send` del envío de códigos de verificación recibe un `AbortSignal`.

## Habilitar métodos de inicio de sesión según sea necesario

Cada canal se configura una sola vez. Si la verificación de inicio de sesión falla, se devuelve `REJECTED` (0); si la cuenta no está registrada, se devuelve `NOT_REGISTERED` (-1); en caso de error en la solicitud, se lanza una excepción. Todas las constantes se importan desde `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` activa el inicio de sesión con correo electrónico y contraseña.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configura de forma unificada el inicio de sesión por SMS y el inicio de sesión con contraseña para móvil.
- Si solo se usa la contraseña para móvil, se puede llamar a `setSms(undefined, loginPhone)`. Si solo se usa el SMS, se puede llamar a `setSms(loginSms, undefined, sendSms)`. La página de inicio de sesión utiliza [TabLine](https://webc.site/zh/ui/TabLine) para cambiar de canal. Cuando ambos métodos de inicio de sesión con móvil están activados, se cambia mediante [DropChoice](https://webc.site/zh/ui/DropChoice) junto a «Inicio de sesión con móvil». El título permanece sin cambios y una flecha indica el método actual. Se conserva el número de móvil, pero se borran la contraseña y el código de verificación.
- Una nueva configuración reemplaza todo el canal. Llamar a `offEmail()`, `offSms()` o `offProvider()` desregistra, respectivamente, el conjunto completo de callbacks.

## Código de país para móviles

El inicio de sesión con contraseña para móvil, el inicio de sesión por SMS, el registro y el restablecimiento de contraseña comparten [InputPhone](https://webc.site/zh/ui/InputPhone). Se puede introducir un código de país, el nombre de una región o un código regional de dos caracteres para filtrar, o bien pegar un número completo en el campo del móvil. Al cambiar de método de inicio de sesión o de idioma de la interfaz, se conservan el número y el código de país ya introducidos.

Auth llama a `setName('auth')` para guardar el último número de móvil, código de país y región introducidos en `webc:phone:auth` del almacenamiento local del dispositivo. Los datos se sincronizan entre pestañas del mismo origen, pero no se guardan contraseñas ni códigos de verificación. Al volver a iniciar sesión con una cuenta determinada, se rellenan prioritariamente los datos de esa cuenta. Si no hay registros, se deduce el código de país predeterminado según el idioma actual de la interfaz. Al borrar el número de móvil, se conserva el código de país. Otras personas que usen el mismo dispositivo también podrán ver los números guardados.

Todos los callbacks de móvil reciben una cadena con el signo más y el código de país. Por ejemplo, si se selecciona +86 y se introduce `13800000000`, al enviar se llama a `sendSms(SMS, '+8613800000000', signal)` y, al verificar, a `loginSms('+8613800000000', '123456')`. La lista de cuentas también se rellena con este formato. Al cambiar de código de país, se borra el código de verificación; al volver al número anterior, se puede continuar la cuenta atrás de reenvío original.

## Registro y restablecimiento de contraseña

El correo electrónico y el móvil comparten el siguiente formato de callback. `account` es el correo electrónico o el número de móvil del canal actual, y `code` es la cadena del código de verificación, incluyendo los ceros iniciales. Si la verificación falla, se devuelve `REJECTED`; si se produce un error en la solicitud, se lanza una excepción.

- `send(kind, account, signal)` devuelve, en caso de éxito, los segundos que quedan hasta que se permita volver a enviar. En la demo, el valor predeterminado es `60`; en la integración real, se debe usar el valor en segundos devuelto por el servidor. `kind` puede ser `SMS` (4) para inicio de sesión por SMS, `SIGNUP` (2) para registro o `RESET` (3) para restablecimiento de contraseña. [InputCode](https://webc.site/zh/ui/InputCode) lleva un temporizador independiente según el uso, el canal y la cuenta; el botón de envío se desactiva durante el envío y la cuenta atrás.
- `reset(account, newPassword, code)` devuelve `ACCEPTED` en caso de éxito. En este canal deben configurarse tanto el envío del código de verificación como el inicio de sesión con contraseña. Si la operación se realiza correctamente, se vuelve a la página de inicio de sesión con contraseña de dicho canal.
- `signup(account, name, password, code)` registra e inicia sesión; en caso de éxito, devuelve `[uid, name]`. También es necesario configurar el envío del código de verificación para este canal. Si al iniciar sesión se devuelve `NOT_REGISTERED`, se puede acceder al proceso de registro. Si solo se activa el registro, se puede llamar a `setEmail(loginEmail, send, undefined, signup)`.
- Al hacer clic en «Registrar» o «Restablecer contraseña», el punto de entrada se determina según los canales disponibles para esa acción. Si ambos están disponibles, primero se selecciona el número de móvil o el correo electrónico; si solo hay uno, se rellena directamente; si no hay canales disponibles, el punto de entrada se oculta. Al volver a la página de selección, se conservan por separado el correo electrónico y el número de móvil. El campo de contraseña reutiliza [InputPassword](https://webc.site/zh/ui/InputPassword).
- Si se proporciona `agreementUrl`, debajo del botón de registro aparece «Acuerdo de usuario». Al hacer clic, se abre el documento mediante [BoxMd](https://webc.site/zh/ui/BoxMd), y `$LANG` en la URL se sustituye por el idioma actual. Al cerrar el acuerdo, se conservan el formulario original y la cuenta atrás del código de verificación. Si se omite la URL, se oculta toda la línea.

## Inicio de sesión con terceros

`setProvider(authorize, provider_li)` muestra las plataformas según el orden de la lista. El callback de autorización es `authorize(type_id, uid)`.

- Al hacer clic en el botón de una plataforma, `uid` es `0`. Cuando se vuelve a autorizar una cuenta cuya sesión se ha cerrado, se pasa el ID de usuario numérico de esa fila para distinguir varias cuentas de la misma plataforma.
- Si la autorización tiene éxito, se devuelve `[uid, name]`. Por ejemplo, después de que el usuario «Lin Xia» inicie sesión con WeChat, la fila principal muestra «Lin Xia» y la fila secundaria muestra «WeChat».
- Si el usuario cancela la autorización, basta con ejecutar `return` o devolver `null`. La ventana emergente conserva la página original, el contenido ya introducido y el mensaje anterior, y se puede volver a intentar. Solo si se devuelve explícitamente `NOT_REGISTERED` se inicia el proceso de registro según la configuración.
- El ID de tipo de la plataforma debe coincidir con `method` en los registros de cuentas del servidor, y debe ser un entero positivo único que no se solape con otros ni con los valores del 1 al 5.

```js
const offProvider = setProvider(authorize, [
  ['Cuenta de empresa', 'CompanyLogin', 21],
  ['Socio colaborador', 'PartnerLogin', 22]
])
```

Cada fila es `[Nombre visible, clase CSS, ID de tipo]`. El icono se muestra mediante un fondo SVG. La misma clase se aplica tanto al botón de la fila en [DropBar](https://webc.site/zh/ui/DropBar) como al panel emergente de [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` ofrece una lista de ejemplo de nueve plataformas e importa los estilos asociados. Puede seleccionar, ordenar y modificar los ID de tipo según su negocio. Para una personalización total, solo debe importar `setProvider` y proporcionar sus propios estilos.

## Sesión y sincronización

- `onAuth(renderUser, showError?)` consulta la cuenta en la primera suscripción y luego pasa el ID de usuario actual y la lista a `renderUser(uid, rows)`. Si no hay cuenta actual, el ID es `0`. Ante un fallo en la consulta solo se llama a `showError(error)`. Ninguno de los dos callbacks necesita devolver un valor.
- `setBroadcast('app:auth')` habilita la sincronización entre pestañas del mismo origen. El canal solo envía notificaciones de actualización; cada página consulta la cuenta por su cuenta. Tras modificar la sesión en otro punto de la aplicación, llame a `await authRefresh()`. Espera a que la actualización actual finalice; la lista se entrega a través de `onAuth`.
- `init`, `onAuth` y cada `setXxx` devuelven una función de limpieza independiente. Al salir de una página, llame a `offWatch()` para cancelar la suscripción. Al cambiar de aplicación, llame a `offAccounts()`, `offEmail()`, etc., para liberar las configuraciones.
- Para instancias de inicio de sesión aisladas, use la exportación nominal `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` devuelve un array de callbacks del canal, `providerLi()` devuelve `[función de autorización, lista de plataformas]`, `renderAvatar` renderiza el avatar de la cuenta y `phone_name` es el nombre del borrador del número de teléfono. Devuelve `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` de una instancia independiente; la exportación predeterminada del módulo comparte la instancia a nivel de aplicación con `setEmail`, `setSms` y `setProvider`.

## Diálogo y componente incrustado

`authOpen(dom?)` está unido a [Box](https://webc.site/zh/ui/Box) y se monta de forma predeterminada en el nodo raíz de la página. Al iniciar sesión o cambiar con éxito devuelve `[uid, name]`; al cerrar, cancelar o no estar aún inicializado devuelve `false`. Tras cerrar, se restaura el foco. Si es necesario cerrar el diálogo manualmente al desmontar la página, llame a `const [result, close] = authDialog(dom)` y use `await result` para obtener el mismo resultado.

Para el uso incrustado, emplee la exportación predeterminada `Auth`. Llame a `const unmount = Auth(dom, onDone)` para montar; al completar con éxito se ejecuta el callback opcional `onDone([uid, name])`. Al salir de la página, llame a `unmount()`.

## Aparición automática cuando la solicitud requiere inicio de sesión

Ejecute `webc add api` y lleve a cabo [init(url)](https://webc.site/zh/ui/api) en el punto de entrada de la aplicación. La configuración predeterminada gestiona `NeedSignin` a través de [Auth.hix](https://webc.site/zh/ui/Auth.hix). Las solicitudes concurrentes comparten un solo diálogo; cada solicitud conserva su error original. Tras el inicio de sesión, es la capa de negocio quien decide si reintenta. Si solo se usa un cuadro de inicio de sesión independiente, no es necesario configurar RPC.

Al unir el RPC de inicio de sesión generado a la interfaz de cuenta, conserve el valor de retorno original. La interfaz de inicio de sesión debe permitir llamadas de visitantes.

```js
setEmail(loginRpc)
```

## Cuenta y contraseña de demostración

La demostración no se conecta a servicios reales; no introduzca contraseñas reales. Haga clic en «Reiniciar demo» para restaurar las cuentas iniciales.

- Mira · `mira@example.com` · Contraseña `demo` · Cuenta actual
- Kai · `kai@example.com` · Contraseña `demo` · Sesión activa, haga clic para cambiar
- Alex · `demo@example.com` · Contraseña `demo` · Cerrado, haga clic para iniciar sesión de nuevo
- En la página de inicio de sesión por correo, introduzca `new@example.com` y cualquier contraseña de demostración; tras enviar, seleccione «Registrarse por correo», el correo ya está rellenado, el alias y la contraseña son opcionales. Para el inicio de sesión por teléfono, seleccione +86 y escriba `13800000000`, contraseña `demo`; también puede cambiar al inicio de sesión por SMS. Los códigos de verificación de demostración para registro, recuperación de contraseña e inicio de sesión por SMS son `123456`. Durante el envío solo se muestra la animación Load; el botón de envío permanece deshabilitado durante el envío y durante la cuenta atrás de 60 segundos para reenviar. Tras el envío correcto, el botón muestra «Código enviado» y los segundos restantes; el campo de entrada sigue siendo editable.
- El inicio de sesión con cuentas de terceros ofrece Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab y Facebook. Haga clic en la flecha desplegable para probar más métodos de inicio de sesión. El usuario de demostración de WeChat es «Lin Xia». Cambiar el idioma solo modifica los nombres de visualización de las plataformas. Todas las autorizaciones son simulaciones locales.

## Sincronización entre pestañas

Abra dos páginas de demostración en el mismo navegador y muestre la lista de cuentas en cada una. Cambie a Kai en la primera página; la cuenta actual de la segunda se sincronizará y se colocará en la parte superior. Pruebe también a cerrar sesión o eliminar una cuenta. Los formularios de inicio de sesión y registro en los que se esté escribiendo conservarán los datos introducidos.

La demostración simula el backend mediante almacenamiento local del mismo origen; la lista de cuentas solo comparte ID numérico, estado de sesión y método de inicio. El número de teléfono usa `webc:phone:auth-demo` de forma independiente; al hacer clic en «Reiniciar demo» se vacía. El alias y la contraseña se guardan únicamente en la memoria de la página actual; las demás páginas mostrarán las cuentas creadas como «Usuario de demo». Para la integración en producción, use `setBroadcast` para configurar el canal de difusión.

## Inicio de sesión y gestión de cuentas

- La cuenta actual siempre ocupa el primer lugar. Haga clic en la fila de la cuenta o en la flecha hacia la derecha para entrar en esa cuenta. Haga clic en una cuenta cerrada para volver a iniciar sesión.
- En escritorio, al pasar el cursor o enfocar con el teclado una fila de cuenta, los botones de acción aparecen en el lugar del avatar. En dispositivos táctiles los botones de acción son siempre visibles. Haga clic en el triángulo desplegable a la derecha de la cuenta y seleccione «Cerrar sesión» para salir de esa cuenta. Haga clic en el icono de papelera para eliminar el registro visual de una cuenta cerrada.
- El botón «Cerrar todas las sesiones», situado en la parte inferior derecha de la lista, cierra todas las cuentas del dispositivo y conserva los registros. Tras cerrar todas, solo se muestra «Añadir cuenta».
- Cuando hay muchas cuentas, la lista ocupa como máximo el 40 % de la altura del visor y puede desplazarse con la rueda del ratón, el tacto o arrastrando la barra de desplazamiento.
- Haga clic en «Añadir cuenta» en el lado izquierdo para abrir el formulario de inicio de sesión; haga clic en la flecha de retroceso en la esquina superior izquierda para volver a la lista de cuentas. Si el registro o la recuperación tiene dos métodos, la flecha de retroceso del formulario primero volverá a la página de selección y luego al método de inicio original. Al volver tras cambiar del inicio por SMS al registro, se conserva el número de teléfono y se borra el código de verificación.
- Los botones de inicio de sesión con terceros se disponen en una fila según el ancho disponible. Cuando el espacio es insuficiente, haga clic en «Más métodos de inicio» para desplegar el panel de iconos; use las flechas direccionales para seleccionar la plataforma y pulse Intro para iniciar sesión.
- Es posible alternar entre el inicio de sesión con correo electrónico y con teléfono móvil. Al cambiar, se conservan el correo electrónico y el número de teléfono, y se borran la contraseña y el código de verificación. Una vez restablecida la contraseña correctamente, se vuelve al inicio de sesión con contraseña del canal correspondiente.
