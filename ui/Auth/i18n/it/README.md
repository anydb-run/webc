# Accesso, registrazione e passaggio tra più account

Eseguire `webc add Auth`; se è necessaria anche la pagina di impostazioni integrata, eseguire `webc add UserConf`. Prima associare l'interfaccia di gestione degli account, quindi scegliere quali metodi di accesso abilitare. E-mail, password per cellulare, SMS e autenticazione tramite terze parti possono essere attivati indipendentemente.

Lo stato degli account può essere sottoscritto separatamente. Il modulo e l'elenco degli account vengono caricati solo all'apertura della finestra di accesso o al montaggio della vista incorporata; durante l'attesa viene visualizzato `Load`. Dopo la chiusura del popup, i moduli in ritardo non verranno montati.

## Inizializzazione della gestione degli account

I primi cinque parametri di `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` sono funzioni fornite dall'applicazione. Nell'esempio, `initSettings` è la funzione `init` di [UserConf](https://webc.site/zh/ui/UserConf). Il sesto parametro è la funzione per il montaggio della pagina di impostazioni; se omesso, l'accesso alle impostazioni viene nascosto. Il settimo parametro è l'indirizzo Markdown del contratto utente. Se si desidera fornire solo il contratto, passare `undefined` come sesto argomento.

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

## Impostazioni dell'account

Sia il menu operativo dell'account corrente sia quello degli altri account connessi possono mostrare «Impostazioni». Al clic, nella stessa finestra vengono aperti i dati dell'account selezionato, mantenendo l'identità attualmente connessa. In alto a sinistra si torna all'elenco; il pulsante di chiusura in basso termina il popup. Gli account disconnessi non dispongono dell'accesso alle impostazioni.

`settings(dom, uid, refresh, onBack)` monta le impostazioni in base all'ID utente e restituisce la funzione di disinstallazione. La pagina di impostazioni personalizzata chiama `onBack()` per tornare all'elenco degli account. Una volta salvati i dati, chiamare `refresh()` per aggiornare l'elenco. Utilizzando [UserConf](https://webc.site/zh/ui/UserConf) è possibile aggiungere in sequenza avatar, nome utente, più indirizzi e-mail, più numeri di cellulare, password e campi personalizzati. Nella demo viene utilizzato il codice di verifica `123456` e la password originale è `demo`. Le modifiche rimangono solo nella pagina corrente.

## Cosa viene restituito al successo dell'accesso

Dopo un accesso riuscito tramite e-mail e password, password per cellulare, codice SMS o autenticazione tramite terze parti, viene restituito `[uid, name]`. Anche la registrazione seguita dall'accesso e il passaggio tra account restituiscono questi due valori. `uid` è l'ID utente intero positivo assegnato dal server, mentre `name` è una stringa corrispondente al nickname. L'interfaccia visualizza il nickname, ma le operazioni sull'account utilizzano sempre `uid`.

- `loginEmail(email, password)` restituisce `[1, 'Mira']` in caso di successo.
- `loginPhone(phone, password)` e `loginSms(phone, code)`, quando effettuano l'accesso allo stesso account, restituiscono entrambi `[4, 'Noah']`.
- `authorize(type_id, uid)`, quando l'autenticazione tramite WeChat ha successo, restituisce ad esempio `[1042, '林夏']`.

Questi sono dati di esempio. Tutte le callback del backend possono restituire direttamente il risultato oppure una Promise che lo risolve. Al successo dell'accesso, il server dovrebbe aver già creato una sessione; la successiva chiamata a `accountLi()` potrà leggere gli stessi `uid` e `name`, e lo stato di quella riga sarà `CURRENT`.

## Cosa restituisce l'elenco degli account

`accountLi()` restituisce un array di righe degli account, ciascuna nel formato `[uid, name, state, method, account?, avatar?]`. In assenza di record restituisce `[]`. In caso di errore durante la richiesta, viene lanciata un'eccezione e l'interfaccia offre la possibilità di riprovare.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` e `name` sono coerenti con i risultati dell'accesso. Ogni utente occupa una riga. Quando lo stesso numero di cellulare passa dall'accesso con password a quello con SMS, viene aggiornato il `method` della riga esistente.
- `state` indica lo stato dell'account. `CURRENT` (2) indica l'account corrente, `SIGNIN` (1) un altro account già connesso, `EXITED` (0) un account disconnesso. Può esserci al massimo una riga con stato `CURRENT`.
- `method` è il codice numerico del metodo di accesso. E-mail è `EMAIL` (1), password per cellulare è `PHONE` (5), SMS è `SMS` (4). Per l'accesso tramite terze parti, si inserisce direttamente l'ID della piattaforma presente in `setProvider`.
- `account` è una stringa con l'indirizzo e-mail o il numero di cellulare, utilizzata per la visualizzazione nell'elenco e per il precompilaggio in caso di nuovo accesso. Per i numeri di cellulare vengono conservati il prefisso nazionale e lo zero iniziale. Se l'account e il nickname sono identici, viene visualizzato un solo valore.
- `avatar` è un indirizzo opzionale per l'[avatar](https://webc.site/zh/ui/Avatar). Per gli account di terze parti con avatar, la quinta colonna viene lasciata vuota; in assenza di avatar, la riga può terminare direttamente alla quarta colonna. Se l'indirizzo non viene fornito o il caricamento fallisce, non vengono visualizzati né l'avatar né la prima lettera del nickname o l'immagine segnaposto. L'avatar si trova in fondo alla riga; per gli account disconnessi viene visualizzato in grigio.

Ad esempio, in `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identifica l'utente e `15` identifica WeChat. Il backend restituisce solo l'ID della piattaforma; l'elenco e il pulsante di accesso utilizzano entrambi il nome della piattaforma impostato da `setProvider`, visualizzato come «Weixin» in cinese e come «WeChat» in inglese. L'interfaccia non mostra né l'ID utente né l'ID della piattaforma.

## Passaggio, disconnessione e rimozione

- `switchAccount(uid)` passa all'account già connesso specificato o accede all'account corrente; in caso di successo restituisce `[uid, name]`.
- `signout(uid)` disconnette un account; in caso di successo restituisce `ACCEPTED`, mantiene la riga e ne cambia lo stato in `EXITED`.
- `signoutAll()` disconnette tutti gli account presenti sul dispositivo; in caso di successo restituisce `ACCEPTED` e mantiene tutti i record.
- `forget(uid)` rimuove dal server i record di visualizzazione degli account disconnessi presenti nell'elenco locale; in caso di successo restituisce `ACCEPTED`. L'utente potrà comunque ricollegarsi.

Il valore di `ACCEPTED` è `1`. Se una delle operazioni sopra indicate viene rifiutata, viene restituito `REJECTED` (0); in caso di eccezione durante la richiesta, viene lanciata un'eccezione. Durante l'esecuzione, al posto del pulsante viene visualizzata l'animazione [Load](https://webc.site/zh/ui/Load). Al successo, l'elenco viene ricaricato; in caso di fallimento, è possibile riprovare.

La chiusura del popup interrompe solo l'attesa dell'interfaccia. Le operazioni già inviate — accesso, registrazione, reimpostazione della password, passaggio, disconnessione e rimozione — continuano a essere eseguite. Una volta completate con successo le modifiche alla sessione, Auth aggiorna l'elenco degli account ancora sottoscritto e notifica le altre schede. Solo la callback `send` per l'invio dei codici di verifica accetta un `AbortSignal`.

## Abilitare i metodi di accesso su richiesta

Ogni canale viene configurato una sola volta. Se la verifica del login fallisce, restituisce `REJECTED` (0); se l'account non è registrato, restituisce `NOT_REGISTERED` (-1); in caso di richieste anomale, lancia un errore. Le costanti vengono tutte importate da `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` abilita il login con email e password.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configura in modo unificato il login tramite SMS e password del numero di telefono.
- Per utilizzare solo la password del telefono, è possibile chiamare `setSms(undefined, loginPhone)`. Per utilizzare solo l'SMS, è possibile chiamare `setSms(loginSms, undefined, sendSms)`. La pagina di login utilizza [TabLine](https://webc.site/zh/ui/TabLine) per passare da un canale all'altro. Quando entrambi i metodi di login tramite telefono sono abilitati, si passa da uno all'altro tramite [DropChoice](https://webc.site/zh/ui/DropChoice) accanto a "Login con telefono". Il titolo rimane invariato, mentre la freccia indica il metodo corrente. Il numero di telefono viene conservato, mentre la password e il codice di verifica vengono svuotati.
- Una nuova configurazione sostituisce l'intero canale. Chiamando `offEmail()`, `offSms()` o `offProvider()` è possibile disiscrivere rispettivamente l'intero gruppo di callback.

## Prefisso telefonico

Il login con password del telefono, il login tramite SMS, la registrazione e il ripristino della password condividono tutti [InputPhone](https://webc.site/zh/ui/InputPhone). È possibile inserire un prefisso, il nome di una regione o un codice regionale a due cifre per filtrare, oppure incollare un numero completo nel campo del numero di telefono. Al cambio di metodo di login o di lingua dell'interfaccia, il numero e il prefisso già inseriti vengono conservati.

Auth chiama `setName('auth')` per salvare il numero di telefono, il prefisso e la regione inseriti di recente nel localStorage locale, in `webc:phone:auth`. I dati vengono sincronizzati tra le schede della stessa origine, ma non vengono salvati la password né il codice di verifica. Al nuovo login con un account specifico, il sistema riempie automaticamente i dati di quell'account. In assenza di record, il prefisso predefinito viene dedotto in base alla lingua corrente dell'interfaccia. Dopo aver svuotato il numero di telefono, il prefisso viene mantenuto. Anche altre persone che utilizzano lo stesso dispositivo possono vedere i numeri salvati.

Tutte le callback relative ai numeri di telefono ricevono una stringa con il segno più e il prefisso. Ad esempio, selezionando +86 e inserendo `13800000000`, al momento dell'invio si chiama `sendSms(SMS, '+8613800000000', signal)`; al momento della verifica, si chiama `loginSms('+8613800000000', '123456')`. Anche l'elenco degli account viene riempito con questo formato. Al cambio di prefisso, il codice di verifica viene svuotato; tornando al numero precedente, il conto alla rovescia per il reinvio riprende da dove si era interrotto.

## Registrazione e ripristino della password

Email e telefono condividono il seguente formato di callback. `account` indica l'email o il numero di telefono del canale corrente, mentre `code` è la stringa del codice di verifica, mantenendo gli zeri iniziali. In caso di verifica fallita, restituisce `REJECTED`; in caso di richieste anomale, lancia un errore.

- `send(kind, account, signal)` restituisce, in caso di successo, il numero di secondi rimanenti prima del prossimo invio consentito. La versione di esempio restituisce di default `60`; in produzione, il valore da utilizzare è quello restituito dal server. `kind` può essere `SMS` (4) per il login tramite SMS, `SIGNUP` (2) per la registrazione o `RESET` (3) per il ripristino della password. [InputCode](https://webc.site/zh/ui/InputCode) gestisce separatamente il conteggio in base alla finalità, al canale e all'account; durante l'invio e il conto alla rovescia, il pulsante di invio rimane disabilitato.
- `reset(account, newPassword, code)` restituisce `ACCEPTED` in caso di successo. Per questo canale è necessario configurare sia l'invio del codice di verifica sia il login con password. Al termine, si torna alla pagina di login con password del canale corrente.
- `signup(account, name, password, code)` registra l'utente e lo fa loggare; in caso di successo, restituisce `[uid, name]`. Per questo canale è necessario configurare l'invio del codice di verifica. Se il login restituisce `NOT_REGISTERED`, è possibile avviare la procedura di registrazione. Se è abilitata solo la registrazione, è possibile chiamare `setEmail(loginEmail, send, undefined, signup)`.
- Al clic su "Registrati" o "Ripristina password", l'accesso viene determinato in base ai canali disponibili per l'operazione corrente. Se entrambi i metodi sono supportati, si sceglie prima tra numero di telefono ed email; se ne è disponibile solo uno, si compila direttamente; in assenza di canali disponibili, il pulsante di accesso viene nascosto. Al ritorno alla pagina di selezione, l'email e il numero di telefono vengono conservati separatamente. Il campo della password utilizza [InputPassword](https://webc.site/zh/ui/InputPassword).
- Se viene fornito `agreementUrl`, sotto il pulsante di registrazione viene visualizzato "Accordo utente". Al clic, il documento si apre tramite [BoxMd](https://webc.site/zh/ui/BoxMd); `$LANG` nell'URL viene sostituito con la lingua corrente. Dopo aver chiuso l'accordo, il modulo e il conto alla rovescia del codice di verifica rimangono invariati. Se l'URL viene omesso, l'intera riga viene nascosta.

## Login tramite terze parti

`setProvider(authorize, provider_li)` visualizza le piattaforme nell'ordine specificato nella lista. La callback di autorizzazione è `authorize(type_id, uid)`.

- Al clic sul pulsante di una piattaforma, `uid` è `0`. Se si autorizza nuovamente un account da cui si è effettuato il logout, si trasmette l'ID utente numerico di quella riga per distinguere più account sulla stessa piattaforma.
- Al completamento dell'autorizzazione, restituisce `[uid, name]`. Ad esempio, dopo che l'utente "Lin Xia" ha effettuato il login tramite WeChat, la riga principale mostra "Lin Xia" e la riga secondaria "WeChat".
- Se l'utente annulla l'autorizzazione, si restituisce direttamente con `return` o `null`. Il popup mantiene la pagina, i dati inseriti e i messaggi originali, consentendo di riprovare. Solo se viene restituito esplicitamente `NOT_REGISTERED` si avvia la procedura di registrazione secondo la configurazione.
- L'ID di tipo della piattaforma deve corrispondere al campo `method` dei record degli account sul server; si utilizzano interi positivi, non duplicati e diversi da `1` a `5`.

```js
const offProvider = setProvider(authorize, [
  ['Account aziendale', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Ciascuna riga ha il formato `[Nome visualizzato, classe CSS, ID di tipo]`. L'icona viene visualizzata tramite un'immagine di sfondo SVG. La stessa classe CSS viene applicata sia al pulsante inline di [DropBar](https://webc.site/zh/ui/DropBar) sia al pannello a comparsa di [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` fornisce un elenco di esempi per nove piattaforme e importa gli stili associati. È possibile selezionare, ordinare e modificare i Type ID in base alle esigenze aziendali. In caso di personalizzazione completa, è sufficiente importare `setProvider` e fornire i propri stili.

## Sessione e sincronizzazione

- `onAuth(renderUser, showError?)` interroga l'account al primo abbonamento, quindi passa l'ID utente corrente e l'elenco a `renderUser(uid, rows)`. Se non è presente un account corrente, l'ID è `0`. In caso di errore dell'interrogazione viene chiamato solo `showError(error)`. Nessuno dei due callback richiede un valore di ritorno.
- `setBroadcast('app:auth')` abilita la sincronizzazione tra schede della stessa origine. Il canale invia solo notifiche di aggiornamento; ogni pagina interroga autonomamente l'account. Se la sessione viene modificata altrove nell'applicazione, chiamare `await authRefresh()`. Quest'ultimo attende il completamento dell'aggiornamento e consegna l'elenco tramite `onAuth`.
- `init`, `onAuth` e ogni `setXxx` restituiscono una funzione di pulizia indipendente. All'abbandono della pagina chiamare `offWatch()` per annullare l'abbonamento. Al cambio di applicazione chiamare `offAccounts()`, `offEmail()` e simili per rilasciare le configurazioni.
- Per istanze di login isolate, utilizzare l'esportazione nominata `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` restituisce l'array di callback per il canale indicato, `providerLi()` restituisce `[funzione di autorizzazione, elenco piattaforme]`, `renderAvatar` renderizza l'avatar dell'account e `phone_name` è il nome della bozza del numero di telefono. Viene restituita un'istanza indipendente `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; l'esportazione predefinita del modulo condivide l'istanza a livello di applicazione con `setEmail`, `setSms` e `setProvider`.

## Finestre popup e componenti incorporati

`authOpen(dom?)` è già collegato a [Box](https://webc.site/zh/ui/Box) e per default viene montato sul nodo radice della pagina. Al completamento del login o del cambio account restituisce `[uid, name]`; in caso di chiusura, annullamento o mancata inizializzazione restituisce `false`. Dopo la chiusura il focus viene ripristinato. Se è necessario chiudere manualmente la finestra al distacco della pagina, chiamare `const [result, close] = authDialog(dom)` e usare `await result` per ottenere lo stesso risultato.

Per l'incorporamento, utilizzare l'esportazione predefinita `Auth`. Chiamare `const unmount = Auth(dom, onDone)` per montarla; in caso di successo viene eseguito il callback opzionale `onDone([uid, name])`. All'abbandono della pagina chiamare `unmount()`.

## Finestra automatica quando una richiesta richiede il login

Eseguire `webc add api` e richiamare [init(url)](https://webc.site/zh/ui/api) nel punto di ingresso dell'applicazione. La configurazione predefinita gestisce `NeedSignin` tramite [Auth.hix](https://webc.site/zh/ui/Auth.hix). Le richieste concorrenti condividono una singola finestra popup, ognuna conservando il proprio errore originale. Dopo il login, è la logica di business a decidere se riprovare. Se si usa esclusivamente una finestra di login indipendente, non è necessaria alcuna configurazione RPC.

Quando si associa l'RPC di login generato all'interfaccia account, conservare il valore di ritorno originale. L'interfaccia di login deve consentire le chiamate da parte dei visitatori non autenticati.

```js
setEmail(loginRpc)
```

## Account e password di demo

La demo non si connette a servizi reali; non inserire password autentiche. Fare clic su «Ripristina demo» per ripristinare gli account iniziali.

- Mira · `mira@example.com` · Password `demo` · Account corrente
- Kai · `kai@example.com` · Password `demo` · Autenticato, fare clic per passare a questo account
- Alex · `demo@example.com` · Password `demo` · Disconnesso, fare clic per ricollegarsi
- Nella pagina di login via email inserire `new@example.com` e una qualsiasi password di demo, poi selezionare «Registrati tramite email»: l'indirizzo email è già compilato, nickname e password sono a scelta. Per il login via telefono, selezionare +86 e inserire `13800000000` con password `demo`; è anche possibile passare al login via SMS. Il codice di verifica demo per registrazione, ripristino della password e login via SMS è sempre `123456`. Durante l'invio viene mostrata solo un'animazione di caricamento; il pulsante di invio è disabilitato durante l'invio e per i 60 secondi di countdown prima del nuovo tentativo. Dopo l'invio riuscito, il pulsante mostra «Codice di verifica inviato» e il numero di secondi rimanenti; il campo di inserimento può essere compilato senza interruzioni.
- Il login tramite account di terze parti offre Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab e Facebook. Fare clic sulla freccia a discesa per esplorare altri metodi di login. L'utente demo di WeChat è «Lin Xia». Il cambio di lingua modifica solo il nome visualizzato delle piattaforme. Tutte le autorizzazioni sono simulate in locale.

## Sincronizzazione tra più schede

Aprire due pagine demo nello stesso browser e mostrare in entrambe l'elenco degli account. Nella prima pagina passare a Kai: l'account corrente nella seconda pagina verrà sincronizzato e spostato in cima. Provare anche a disconnettersi o a rimuovere un account. I moduli di login e registrazione in fase di compilazione conservano i dati inseriti.

La demo simula il backend tramite lo storage locale della stessa origine; l'elenco degli account condivide solo ID numerici, stato di autenticazione e metodo di login. Il numero di telefono è salvato separatamente in `webc:phone:auth-demo`; fare clic su «Ripristina demo» per cancellarlo. Nickname e password sono conservati solo nella memoria della pagina corrente; le altre pagine mostreranno gli account creati dall'utente come «Utente demo». Per l'integrazione in produzione, configurare il canale di broadcast con `setBroadcast`.

## Gestione del login e degli account

- L'account corrente è sempre in prima posizione. Fare clic sulla riga dell'account o sulla freccia rivolta a destra per accedervi. Fare clic su un account disconnesso per ricollegarsi.
- Su desktop, passando il mouse o focalizzando con la tastiera una riga dell'account, i pulsanti di azione vengono visualizzati accanto all'avatar. Sui dispositivi touch i pulsanti di azione sono sempre visibili. Fare clic sul triangolo a discesa a destra dell'account e selezionare «Disconnetti» per uscire da quell'account. Fare clic sull'icona del cestino per rimuovere la cronologia di visualizzazione di un account già disconnesso.
- «Disconnetti tutti», in basso a destra nell'elenco, disconnette tutti gli account presenti sul dispositivo conservandone la cronologia. Dopo aver disconnesso tutti, viene mostrato solo «Aggiungi account».
- Quando gli account sono numerosi, l'elenco occupa al massimo il 40% dell'altezza della viewport; è possibile scorrerlo tramite rotellina, tocco o trascinamento della barra di scorrimento.
- Fare clic su «Aggiungi account» a sinistra per aprire il modulo di login; fare clic sulla freccia di ritorno in alto a sinistra per tornare all'elenco degli account. Quando per la registrazione o il ripristino sono disponibili due metodi, la freccia di ritorno del modulo riporta prima alla pagina di selezione, quindi al metodo di login originale. Passando dal login via SMS alla registrazione, al ritorno il numero di telefono viene conservato e il codice di verifica cancellato.
- I pulsanti di login di terze parti sono disposti in una riga in base allo spazio disponibile. Se lo spazio è insufficiente, fare clic su «Altri metodi di login» per espandere il pannello delle icone, selezionare la piattaforma con i tasti freccia e premere Invio per effettuare il login.
- È possibile passare dall'accesso tramite e-mail a quello tramite numero di telefono. Durante il passaggio, e-mail e numero di telefono vengono mantenuti, mentre la password e il codice di verifica vengono azzerati. Una volta completato con successo il ripristino della password, si torna alla schermata di accesso con password del canale corrispondente.
