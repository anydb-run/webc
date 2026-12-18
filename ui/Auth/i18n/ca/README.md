# Inici de sessió, registre i canvi entre diversos comptes

Executeu `webc add Auth` i, si necessiteu la pàgina de configuració integrada, executeu també `webc add UserConf`. Primer vincleu la interfície de gestió de comptes i, a continuació, seleccioneu quins mètodes d'inici de sessió voleu habilitar. El correu electrònic, la contrasenya del telèfon, els SMS i l'autenticació de tercers es poden activar de manera independent.

Es pot subscriure de manera independent a l'estat dels comptes. El formulari i la llista de comptes només es carreguen quan s'obre el quadre d'inici de sessió o es munta una vista incrustada; durant l'espera es mostra `Load`. Un cop es tanca el finestret, els mòduls que arriben tard no es munten.

## Inicialització de la gestió de comptes

Els cinc primers paràmetres de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` són funcions proporcionades per l'aplicació. En l'exemple, `initSettings` és la funció `init` de [UserConf](https://webc.site/zh/ui/UserConf). El sisè paràmetre és la funció per muntar la pàgina de configuració; si s'omet, l'accés a la configuració queda ocult. El setè paràmetre és l'adreça Markdown de l'acord d'usuari. Si només cal especificar l'acord, passeu `undefined` com a sisè paràmetre.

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

## Configuració del compte

Tant el menú d'operacions del compte actual com el dels altres comptes amb sessió oberta poden mostrar l'opció «Configuració». En fer-hi clic, s'obre en el mateix finestret la informació del compte seleccionat, mantenint la identitat amb què s'ha iniciat la sessió. A la cantonada superior esquerra es torna a la llista, i el botó de tancament inferior tanca el finestret. Els comptes de què s'ha tancat la sessió no tenen accés a la configuració.

`settings(dom, uid, refresh, onBack)` munta la configuració segons l'ID d'usuari i retorna una funció per desmuntar-la. La pàgina de configuració personalitzada ha de cridar `onBack()` per tornar a la llista de comptes. Un cop es desat correctament la informació, cal cridar `refresh()` per actualitzar la llista de comptes. Amb [UserConf](https://webc.site/zh/ui/UserConf) es poden afegir, en aquest ordre, l'avatar, el nom d'usuari, diversos correus electrònics, diversos números de telèfon, la contrasenya i camps personalitzats. A la demostració s'utilitza el codi de verificació `123456` i la contrasenya original és `demo`. Els canvis només es conserven a la pàgina actual.

## Què es retorna quan l'inici de sessió té èxit

Després d'un inici de sessió reeixit mitjançant correu electrònic i contrasenya, telèfon i contrasenya, codi de verificació per SMS o autenticació de tercers, es retorna `[uid, name]`. El registre seguit d'un inici de sessió i el canvi de compte també retornen aquests dos valors. `uid` és un ID d'usuari enter positiu assignat pel servidor, i `name` és una cadena amb el sobrenom. La interfície mostra el sobrenom, però les operacions sobre el compte sempre utilitzen `uid`.

- `loginEmail(email, password)` retorna `[1, 'Mira']` quan té èxit.
- `loginPhone(phone, password)` i `loginSms(phone, code)` retornen tots dos `[4, 'Noah']` quan inicien la sessió al mateix compte.
- `authorize(type_id, uid)` retorna, per exemple, `[1042, '林夏']` quan l'autenticació amb WeChat té èxit.

Aquests són dades de demostració. Totes les cridades de tornada del backend poden retornar directament el resultat o un `Promise` que es resolgui en aquest resultat. Quan l'inici de sessió té èxit, el servidor ja hauria d'haver establert la sessió; la consulta següent a `accountLi()` haurà de poder llegir els mateixos `uid` i `name`, i l'estat d'aquella fila haurà de ser `CURRENT`.

## Què retorna la llista de comptes

`accountLi()` retorna una matriu de files de comptes, cadascuna amb el format `[uid, name, state, method, account?, avatar?]`. Si no hi ha registres, retorna `[]`. Si la consulta falla, llança un error i la interfície ofereix la possibilitat de tornar-ho a intentar.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` i `name` coincideixen amb els del resultat de l'inici de sessió. Cada usuari ocupa una fila. Quan un mateix número de telèfon passa d'iniciar la sessió amb contrasenya a fer-ho amb SMS, s'actualitza el `method` de la fila original.
- `state` indica l'estat del compte. `CURRENT` (2) correspon al compte actual, `SIGNIN` (1) a altres comptes amb sessió oberta i `EXITED` (0) als comptes de què s'ha tancat la sessió. Només hi pot haver una fila amb l'estat actual.
- `method` és el número que identifica el mètode d'inici de sessió. El correu electrònic és `EMAIL` (1), la contrasenya del telèfon és `PHONE` (5) i els SMS són `SMS` (4). Per als inicis de sessió de tercers, s'hi indica directament l'ID de plataforma de `setProvider`.
- `account` és una cadena amb el correu electrònic o el número de telèfon, que es mostra a la llista i s'incorpora automàticament quan es torna a iniciar la sessió. Els números de telèfon conserven el prefix de país i el zero inicial. Si el compte i el sobrenom són iguals, només es mostra una vegada.
- `avatar` és una adreça opcional d'una imatge d'[avatar](https://webc.site/zh/ui/Avatar). Quan un compte de tercers té avatar, la cinquena columna es deixa buida; si no en té, la fila pot acabar directament a la quarta columna. Si no es passa cap adreça o la imatge no es pot carregar, no es mostra ni l'avatar, ni el primer caràcter del sobrenom, ni cap imatge de substitució. L'avatar apareix al final de la fila i, en els comptes de què s'ha tancat la sessió, es mostra en gris.

Per exemple, en `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identifica l'usuari i `15` identifica WeChat. El backend només retorna l'ID de plataforma; tant la llista com els botons d'inici de sessió comparteixen el nom de plataforma definit a `setProvider`, que en xinès es mostra com «Wēixìn» i en anglès com «WeChat». La interfície no mostra ni l'ID d'usuari ni l'ID de plataforma.

## Canvi, tancament de sessió i eliminació

- `switchAccount(uid)` canvia al compte amb sessió oberta indicat o entra al compte actual; si té èxit, retorna `[uid, name]`.
- `signout(uid)` tanca la sessió d'un compte; si té èxit, retorna `ACCEPTED`, conserva la fila i en canvia l'estat a `EXITED`.
- `signoutAll()` tanca la sessió de tots els comptes d'aquest dispositiu; si té èxit, retorna `ACCEPTED` i conserva tots els registres.
- `forget(uid)` elimina del servidor el registre de visualització, a la llista local, d'un compte del qual ja s'ha tancat la sessió; si té èxit, retorna `ACCEPTED`. L'usuari encara pot tornar a iniciar la sessió.

El valor de `ACCEPTED` és `1`. Si alguna d'aquestes operacions es rebutja, es retorna `REJECTED` (0); si es produeix una excepció en la sol·licitud, es llança un error. Durant l'operació, al lloc del botó es mostra l'animació [Load](https://webc.site/zh/ui/Load). En cas d'èxit, es torna a consultar la llista; en cas de fallida, es permet tornar-ho a intentar.

Tancar el finestret només interromp l'espera de la interfície. Les operacions d'inici de sessió, registre, restabliment de contrasenya, canvi, tancament de sessió i eliminació que ja s'hagin enviat continuen executant-se. Un cop es compleixen els canvis de sessió, Auth actualitza les llistes de comptes que encara hi estan subscrites i notifica les altres pestanyes. Només el callback `send` d'enviament de codis de verificació rep un `AbortSignal`.

## Habilitació selectiva dels mètodes d'inici de sessió

Cada canal es configura una sola vegada. Si la verificació d'inici de sessió falla, es retorna `REJECTED` (0); si el compte no està registrat, es retorna `NOT_REGISTERED` (-1); i si es produeix una excepció en la sol·licitud, es llança un error. Totes les constants s'importen des de `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` activa l'inici de sessió amb correu electrònic i contrasenya.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configura de manera unificada l'inici de sessió per SMS i amb contrasenya del telèfon.
- Si només s'utilitza la contrasenya del telèfon, es pot cridar `setSms(undefined, loginPhone)`. Si només s'utilitza l'SMS, es pot cridar `setSms(loginSms, undefined, sendSms)`. La pàgina d'inici de sessió utilitza [TabLine](https://webc.site/zh/ui/TabLine) per canviar de canal. Quan s'activen totes dues maneres d'inici de sessió amb telèfon, es canvia mitjançant [DropChoice](https://webc.site/zh/ui/DropChoice) situat al costat de «Inici de sessió amb telèfon». El títol es manté sense canvis i la fletxa indica el mètode actual. Es conserva el número de telèfon i es buiden la contrasenya i el codi de verificació.
- Una nova configuració substitueix tot el canal. Cridar `offEmail()`, `offSms()` o `offProvider()` desregistra, respectivament, tot el grup de retornadors.

## Codi de país del telèfon

L'inici de sessió amb contrasenya del telèfon, l'inici de sessió per SMS, el registre i el restabliment de contrasenya comparteixen [InputPhone](https://webc.site/zh/ui/InputPhone). Es pot filtrar introduint un codi de país, el nom d'una regió o un codi regional de dos caràcters, i també es pot enganxar el número complet al camp del número de telèfon. En canviar de manera d'inici de sessió o d'idioma de la interfície, es conserven el número i el codi de país ja introduïts.

Auth crida `setName('auth')` i desa el número de telèfon, el codi de país i la regió introduïts més recentment al localStorage local, a `webc:phone:auth`. Es sincronitza entre pestanyes del mateix origen; no es desen contrasenyes ni codis de verificació. En tornar a iniciar sessió amb un compte concret, s'omple primer aquest compte. Si no hi ha cap registre, es dedueix el codi de país predeterminat segons l'idioma actual de la interfície. En buidar el número de telèfon, es conserva el codi de país. Altres persones que comparteixin el dispositiu també poden veure els números desats.

Tots els retornadors de telèfon reben una cadena amb el signe més i el codi de país. Per exemple, si es selecciona +86 i s'escriu `13800000000`, en enviar es crida `sendSms(SMS, '+8613800000000', signal)` i en verificar es crida `loginSms('+8613800000000', '123456')`. La llista de comptes també s'omple amb aquest format. En canviar el codi de país es buida el codi de verificació; en tornar al número original es pot continuar el compte enrere de reenviament.

## Registre i restabliment de contrasenya

El correu electrònic i el telèfon comparteixen el format de retornador següent. `account` és el correu electrònic o el número de telèfon del canal actual, i `code` és la cadena del codi de verificació amb els zeros inicials conservats. Si la verificació falla, es retorna `REJECTED`; si es produeix una excepció en la sol·licitud, es llança un error.

- `send(kind, account, signal)` retorna, si té èxit, els segons que falten fins al proper enviament permès. La demostració retorna `60` per defecte; en la integració definitiva, cal prendre els segons que retorna el servidor. `kind` és `SMS` (4) per a l'inici de sessió per SMS, `SIGNUP` (2) per al registre o `RESET` (3) per al restabliment de contrasenya. [InputCode](https://webc.site/zh/ui/InputCode) compta el temps per separat segons l'ús, el canal i el compte, i desactiva el botó d'enviament durant l'enviament i el compte enrere.
- `reset(account, newPassword, code)` retorna `ACCEPTED` amb èxit. Aquest canal requereix configurar simultàniament l'enviament de codis de verificació i l'inici de sessió amb contrasenya. Un cop completat amb èxit, es torna a la pàgina d'inici de sessió amb contrasenya d'aquest canal.
- `signup(account, name, password, code)` registra i inicia sessió, i retorna `[uid, name]` amb èxit. Aquest canal requereix configurar simultàniament l'enviament de codis de verificació. Quan l'inici de sessió retorna `NOT_REGISTERED`, es pot accedir al procés de registre. Si només s'activa el registre, es pot cridar `setEmail(loginEmail, send, undefined, signup)`.
- En fer clic a «Registrar-se» o «Restablir la contrasenya», l'entrada es determina segons els canals disponibles per a aquesta operació. Si se'n poden utilitzar tots dos, primer es selecciona el número de telèfon o el correu electrònic; si només n'hi ha un, es completa directament; si no hi ha cap canal disponible, l'entrada queda ocultada. En tornar a la pàgina de selecció, es conserven independentment el correu electrònic i el número de telèfon. El camp de contrasenya reutilitza [InputPassword](https://webc.site/zh/ui/InputPassword).
- Quan es proporciona `agreementUrl`, sota el botó de registre s'hi mostra «Acord d'usuari». En fer-hi clic, el document s'obre mitjançant [BoxMd](https://webc.site/zh/ui/BoxMd), i `$LANG` dins de l'adreça es substitueix per l'idioma actual. En tancar l'acord, es conserven el formulari original i el recompte enrere del codi de verificació. Si s'omet l'adreça, es talla tota la línia.

## Inici de sessió de tercers

`setProvider(authorize, provider_li)` mostra les plataformes segons l'ordre de la llista. La tornada de l'autorització és `authorize(type_id, uid)`.

- En fer clic al botó d'una plataforma, `uid` és `0`. Quan es torna a autoritzar des d'un compte que ja ha tancat la sessió, s'hi transmet l'ID d'usuari numèric d'aquesta línia per distingir diversos comptes de la mateixa plataforma.
- Quan l'autorització es completa amb èxit, es retorna `[uid, name]`. Per exemple, després que l'usuari «Lin Xia» iniciï sessió mitjançant WeChat, la línia principal mostra «Lin Xia» i la línia secundària mostra «WeChat».
- Quan l'usuari cancel·la l'autorització, es retorna directament o es retorna `null`. El diàleg manté la pàgina original, les dades introduïdes i els missatges originals, de manera que es pot tornar a intentar. Només si es retorna explícitament `NOT_REGISTERED` s'entra en el procés de registre segons la configuració.
- L'ID de tipus de la plataforma ha de coincidir amb `method` dins del registre del compte del servidor; s'han d'utilitzar nombres enters positius, únics entre si i que no siguin de l'`1` al `5`.

```js
const offProvider = setProvider(authorize, [
  ['Compte d'empresa', 'CompanyLogin', 21],
  ['Soci', 'PartnerLogin', 22]
])
```

Cada línia és `[nom de visualització, nom de classe CSS, ID de tipus]`. La icona utilitza una imatge de fons SVG. La mateixa classe s'aplica tant al botó en línia de [DropBar](https://webc.site/zh/ui/DropBar) com al tauler emergent de [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` proporciona una llista d'exemples de nou plataformes i importa els estils corresponents. Es poden seleccionar, ordenar i modificar els ID de tipus segons les necessitats del negoci. Per a una personalització completa, només cal importar `setProvider` i proporcionar els propis estils.

## Sessió i sincronització

- `onAuth(renderUser, showError?)` consulta el compte en la primera subscripció i després passa l'ID d'usuari actual i la llista a `renderUser(uid, rows)`. Quan no hi ha cap compte actual, l'ID és `0`. Si la consulta falla, només crida `showError(error)`. Cap dels dos callbacks no ha de retornar res.
- `setBroadcast('app:auth')` habilita la sincronització entre pestanyes del mateix origen. El canal només envia notificacions d'actualització; cada pàgina consulta el compte pel seu compte. Després que l'aplicació modifiqui la sessió en un altre lloc, crida `await authRefresh()`. Espera que s'acabi aquesta actualització i la llista es lliura mitjançant `onAuth`.
- `init`, `onAuth` i cada `setXxx` retornen una funció de neteja independent. Quan surts de la pàgina, crida `offWatch()` per cancel·lar la subscripció. En canviar d'aplicació, crida `offAccounts()`, `offEmail()`, etc., per alliberar la configuració.
- Quan necessitis una instància d'inici de sessió aïllada, utilitza l'exportació amb nom `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` retorna la matriu de callbacks d'aquest canal, `providerLi()` retorna `[funció d'autorització, llista de plataformes]`, `renderAvatar` renderitza l'avatar del compte i `phone_name` és el nom esborrany del número de telèfon. Retorna `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` d'una instància independent; l'exportació per defecte del mòdul comparteix la instància a nivell d'aplicació amb `setEmail`, `setSms` i `setProvider`.

## Finestres emergents i incrustació

`authOpen(dom?)` ja està enllaçat a [Box](https://webc.site/zh/ui/Box), i per defecte es munta a l'arrel de la pàgina. Quan l'inici de sessió o el canvi té èxit, retorna `[uid, name]`; quan es tanca, es cancel·la o encara no s'ha inicialitzat, retorna `false`. Després de tancar-se, restaura el focus. Si necessites tancar manualment la finestra emergent quan la pàgina es desmunta, pots cridar `const [result, close] = authDialog(dom)` i obtenir el mateix resultat amb `await result`.

Quan s'incrusta, utilitza l'exportació per defecte `Auth`. Crida `const unmount = Auth(dom, onDone)` per muntar-lo; en cas d'èxit, executa el callback opcional `onDone([uid, name])`. Quan surts de la pàgina, crida `unmount()`.

## Obrir automàticament la finestra emergent quan una sol·licitud requereix inici de sessió

Executa `webc add api` i, a l'entrada de l'aplicació, executa [init(url)](https://webc.site/zh/ui/api). La configuració per defecte gestiona `NeedSignin` mitjançant [Auth.hix](https://webc.site/zh/ui/Auth.hix). Les sol·licituds concurrents comparteixen una única finestra emergent i cada sol·licitud conserva l'error original. Després de l'inici de sessió, el negoci decideix si cal reintentar. Si només utilitzes una finestra d'inici de sessió independent, no cal configurar RPC.

En vincular l'RPC d'inici de sessió generat a la interfície del compte, conserva el valor de retorn original. La interfície d'inici de sessió ha de permetre que els visitants la cridin.

```js
setEmail(loginRpc)
```

## Comptes i contrasenyes de demostració

La demostració no es connecta a cap servei real; no introduïu cap contrasenya real. Feu clic a «Restableix la demostració» per restaurar els comptes inicials.

- Mira · `mira@example.com` · contrasenya `demo` · compte actual
- Kai · `kai@example.com` · Contrasenya `demo` · Sessió iniciada, fes clic per canviar
- Alex · `demo@example.com` · Contrasenya `demo` · Sessió tancada, fes clic per iniciar sessió de nou
- En la pàgina d'inici de sessió per correu electrònic, escriu `new@example.com` i qualsevol contrasenya de demostració; després d'enviar, selecciona «Registre per correu electrònic». El correu ja està omplert; el nom d'usuari i la contrasenya són lliures. Per a l'inici de sessió amb telèfon, selecciona +86 i escriu `13800000000`, contrasenya `demo`; també pots canviar a inici de sessió per missatge SMS. El codi de verificació de demostració per al registre, el restabliment de la contrasenya i l'inici de sessió per missatge SMS és sempre `123456`. Durant l'enviament només es mostra l'animació Load; el botó d'enviament queda deshabilitat durant l'enviament i en el compte enrere de 60 segons per a la reenviada. Un cop enviat correctament, el botó mostra «Codi de verificació enviat» i els segons restants; el camp d'introducció es pot omplir igualment.
- L'inici de sessió amb comptes de tercers ofereix Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab i Facebook. Fes clic a la fletxa desplegable per explorar més maneres d'iniciar sessió. L'usuari de demostració de WeChat és «Lin Xia». Canviar l'idioma només modifica el nom visualitzat de la plataforma. Totes les autoritzacions són simulacions locals.

## Sincronització de diverses pestanyes

Obre dues pàgines de demostració al mateix navegador i obre la llista de comptes a cadascuna. Canvia a Kai a la primera pàgina; el compte actual de la segona pàgina es sincronitza i es manté al capdamunt. Prova també a tancar sessió o eliminar un compte. Els formularis d'inici de sessió o registre en curs de ompliment conserven l'entrada.

La demostració utilitza l'emmagatzematge local del mateix domini per simular el backend; la llista de comptes comparteix només l'ID numèric, l'estat d'inici de sessió i el mètode d'inici de sessió. El número de telèfon s'emmagatzema separadament a `webc:phone:auth-demo`; fes clic a «Restableix la demostració» per esbuclar-lo. El nom d'usuari i la contrasenya es conserven només a la memòria de la pàgina actual; les altres pàgines mostraran els comptes creats localment com a «Usuari de demostració». Per a la integració oficial, configura el canal de difusió amb `setBroadcast`.

## Inici de sessió i gestió de comptes

- El compte actual apareix sempre primer. Fes clic a la fila del compte o a la fletxa cap a la dreta per accedir-hi. Fes clic a un compte amb sessió tancada per iniciar sessió de nou.
- En escriptori, en passar el cursor per la fila del compte o en enfocar-la amb el teclat, els botons d'acció s'hi mostren a la posició de l'avatar. En dispositius tàctils, els botons d'acció són sempre visibles. Fes clic al triangle desplegable a la dreta del compte i selecciona «Tancar sessió» per tancar-la. Fes clic a la paperera per eliminar el registre de visualització d'un compte amb sessió tancada.
- «Tanca totes les sessions», a la part inferior dreta de la llista, tanca les sessions de tots els comptes d'aquest dispositiu, conservant els registres. Després de tancar totes les sessions, només es mostra «Afegeix un compte».
- Quan hi ha molts comptes, la llista ocupa com a màxim el 40 % de l'alçada de la vista; es pot navegar amb la roda de desplaçament, el toquem o arrossegant la barra de desplaçament.
- Fes clic a «Afegeix un compte» a l'esquerra per anar al formulari d'inici de sessió; fes clic a la fletxa de retrocés del cantó superior esquerre per tornar a la llista de comptes. Quan hi ha dues opcions per al registre o el restabliment, la fletxa de retrocés del formulari torna primer a la pàgina de selecció i després al mètode d'inici de sessió original. En canviar de l'inici de sessió per SMS al registre, el retrocés conserva el número de telèfon i esbucla el codi de verificació.
- Els botons d'inici de sessió amb comptes de tercers s'alignen en una sola fila segons l'amplada disponible. Quan no n'hi ha prou, fes clic a «Més maneres d'iniciar sessió» per desplegar el panell d'ícones, selecciona la plataforma amb les tecles de fletxa i prem Retorn per iniciar sessió.
- Es pot alternar entre l'inici de sessió per correu electrònic i el d telèfon mòbil. En canviar, es conserven el correu electrònic i el número de telèfon, però es buiden la contrasenya i el codi de verificació. Un cop restablerta correctament la contrasenya, es torna a la pantalla d'inici de sessió amb contrasenya del canal corresponent.
