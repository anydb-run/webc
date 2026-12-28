# Configurazione delle richieste del sito

Eseguire `webc add net` per installare il componente, quindi usare `init(url)` per configurare l'indirizzo di richiesta del sito.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accetta una stringa di indirizzo HTTP o HTTPS completa. Il percorso della richiesta inizia con una singola `/`, ad esempio `apiUrl('/user')`. Se l'indirizzo non è configurato, la chiamata genererà un errore.
- `setFetch(fn)` inietta la funzione di trasporto `(url, init) => Promise<Response>`. `langFetch` aggiunge l'intestazione di lingua prima dell'invio.
- Il callback di `setOnError(fn)` riceve l'indirizzo della richiesta e il codice di stato oppure l'oggetto di errore. L'interruzione volontaria non attiva il callback di errore.
- Quando si lascia il sito, chiamare `offError()` per deregistrare il callback e `unset()` per rimuovere l'associazione dell'indirizzo.

## Valori di ritorno delle interfacce HTTP

`apiUrl(path)` restituisce la stringa di URL completo concatenata. Tutte le seguenti funzioni di richiesta accettano `(path, init?)` e, per impostazione predefinita, includono le credenziali e l'intestazione della lingua corrente. Utilizzare `await` per leggere il risultato.

- `fReq` restituisce il `Response` originale, consentendo di leggere le intestazioni o il flusso di risposta.
- `fTxt` restituisce la stringa del corpo; se il corpo è vuoto, restituisce una stringa vuota.
- `fJson` restituisce il valore JSON analizzato; se il corpo è vuoto, restituisce `undefined`, mentre in caso di formato errato lancia un'eccezione di analisi.
- `fBin` restituisce un `Uint8Array`, adatto per leggere dati binari come i codici di verifica.
- `fRaw` restituisce `[status, bytes]`, ovvero rispettivamente il codice di stato numerico e un `Uint8Array`. Salta la verifica unificata dello stato HTTP e la callback di errore; in caso di errore di rete, lancia direttamente un'eccezione.

Le prime quattro funzioni condividono la gestione degli errori di `fReq`. In caso di fallimento della richiesta di rete, viene lanciato l'errore originale. Se lo stato HTTP è 2xx, 0, 301 o 304, viene restituita la risposta; per tutti gli altri stati, si attiva la callback di errore e viene lanciato il `Response` originale.
