# Quando l'RPC richiede l'accesso, apri automaticamente la finestra di dialogo di login

Esegui `webc add Auth.hix` per installare [Auth](https://webc.site/zh/ui/Auth) e l'adattatore RPC. Se l'intero sito ha già chiamato [init(url) di api](https://webc.site/zh/ui/api), è sufficiente inizializzare la gestione degli account e selezionare il metodo di accesso, senza dover ricollegare nuovamente la finestra pop-up.

## Connessione separata

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valore restituito dall'interfaccia degli account

L'adattatore utilizza direttamente [l'interfaccia degli account di Auth](https://webc.site/zh/ui/Auth). Al momento della connessione al RPC generato, di seguito sono riportati i risultati restituiti al successo di ciascuna funzione.

- `accountLi()` restituisce un array composto da `[uid, name, state, method, account?, avatar?]`; se l'elenco è vuoto, restituisce `[]`. Per gli account di terze parti, `method` corrisponde all'ID della piattaforma e il nome della piattaforma viene tradotto dal frontend. L'avatar opzionale `avatar` è l'URL dell'immagine del profilo.
- `loginEmail(email, password)` e `switchAccount(uid)` restituiscono `[uid, name]`. Anche il login tramite password del telefono, SMS e account di terze parti utilizza questo formato.
- `signout(uid)`, `signoutAll()` e `forget(uid)` restituiscono `ACCEPTED` (1). Se l'operazione viene rifiutata, restituiscono `REJECTED` (0); se l'account non è registrato durante il login, restituiscono `NOT_REGISTERED` (-1). In caso di eccezione nella richiesta, viene sollevata direttamente.

## Finestra di dialogo di login e richiesta originale

- `authHix()` associa `authDialog` all'RPC. Per personalizzare la finestra di dialogo, chiamare `init(dialog)`; entrambi i metodi restituiscono una funzione di disattivazione.
- `dialog()` restituisce `[result, close]`. In caso di successo del login, `await result` restituisce `[uid, name]`; in caso di chiusura, restituisce `false`. `close()` chiude solo l'interfaccia; il login già inviato continua a essere eseguito.
- Quando si riceve `NeedSignin`, le richieste concorrenti condividono una singola finestra di dialogo. Ciascuna richiesta fallisce comunque con lo stato originale; dopo il successo del login, la logica applicativa decide se riprovare. Se la gestione degli account non è stata inizializzata, non viene mostrata alcuna finestra di dialogo.
- Quando si cambia sito, chiamare `offDialog()` per chiudere la finestra di dialogo e annullare l'associazione; successivamente, chiamare `offEmail()`, `offAccounts()` e `offRpc()` per rilasciare le altre configurazioni.
