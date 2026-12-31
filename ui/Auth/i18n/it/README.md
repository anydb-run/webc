# Shell di login e account plug-in

`Auth` gestisce il login, la registrazione, il popup di reimpostazione password e l'orchestrazione dei flussi incorporati; non include alcuna implementazione di canali specifici, piattaforme di terze parti o elenchi di account. La gestione dello stato, le notifiche e le costanti di protocollo si trovano nel modulo di script puro [user](../user/); le funzionalità specifiche vengono registrate su richiesta tramite `use(...)`:

- [AuthAccount](../AuthAccount/): elenco multi-account, cambio, uscita e rimozione
- [AuthMail](../AuthMail/): login con password via email, registrazione e reimpostazione password
- [AuthSms](../AuthSms/): login con password via cellulare, login con codice di verifica SMS, registrazione e reimpostazione password
- [AuthOauth](../AuthOauth/): login tramite autorizzazione di account di terze parti

## Caricamento e passaggio

- All'apertura, legge in parallelo le informazioni dell'account e carica l'interfaccia. Se è già presente uno snapshot dell'account, si passa direttamente al passo corrispondente.
- La barra delle schede, il sottomenu e i campi di input del passo corrente vengono caricati in parallelo, condividendo un unico [Load](../Load/). Quando si passa a un altro metodo di accesso, la barra delle schede già caricata resta operabile; dopo aver lasciato il passo, i risultati in ritardo vengono ignorati.
- Quando l'accesso tramite terze parti è abilitato, il pulsante di autorizzazione e il modulo di accesso vengono caricati in parallelo. È possibile immettere dati non appena il modulo è disponibile; in caso di fallimento del caricamento del pulsante di autorizzazione, è possibile riprovare in modo indipendente. Se l'unico metodo disponibile è l'accesso di terze parti, sarà quest'ultimo a visualizzare l'indicatore di caricamento.
- Il prefisso telefonico internazionale, il codice di verifica e il testo del protocollo vengono caricati on demand. In caso di passaggio ripetuto a un metodo di accesso già caricato, si riutilizza direttamente la cache.

## Utilizzo di base

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Se è abilitato un solo metodo di login (ad esempio registrando solo `AuthMail`), in alto non viene visualizzata la barra di commutazione `TabLine`.
- Se nella registrazione o nella reimpostazione della password è disponibile un solo canale, al clic si accede direttamente al relativo modulo, saltando la pagina di selezione del canale; con due o più canali viene mostrata una pagina di selezione dinamica; in assenza di canali disponibili, l'accesso viene nascosto.
- Se `AuthAccount` non è registrato, all'apertura si accede direttamente al modulo di login, senza il pulsante per tornare all'elenco degli account.
- Le istanze isolate indipendenti utilizzano `authBind()`, che restituisce `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo e interruttori delle funzionalità

La pagina demo offre cinque interruttori — «Gestione account», «Email», «Password cellulare», «SMS» e «Login di terze parti» — per chiamare in tempo reale `use(...)` e commutare i plugin registrati, al fine di verificare le variazioni nella barra di navigazione, nella pagina di selezione dei canali per registrazione/reimpostazione e nell'elenco degli account.
