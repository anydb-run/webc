# Configurazione delle richieste del sito

Quando si inviano solo richieste HTTP, eseguire `webc add net` e configurare il sito con `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accetta solo stringhe di URL HTTP o HTTPS complete. Per ogni richiesta, trasmettere solo un percorso che inizi con un singolo `/`, ad esempio `apiUrl('/user')`. Se l'URL non è configurato, la chiamata genera un errore.
- `setFetch(fn)` inietta una funzione di trasmissione personalizzata `(url, init) => Promise<Response>`. `langFetch` aggiunge l'intestazione della lingua prima dell'invio.
- La callback di `setOnError(fn)` riceve l'indirizzo della richiesta HTTP e il codice di stato o l'oggetto di errore. Non è necessario restituire alcun valore. L'interruzione volontaria non attiva la callback di errore.

## Valori di ritorno delle interfacce HTTP

`apiUrl(path)` restituisce la stringa di URL completo concatenata. Tutte le seguenti funzioni di richiesta accettano `(path, init?)` e, per impostazione predefinita, includono le credenziali e l'intestazione della lingua corrente. Utilizzare `await` per leggere il risultato.

- `fReq` restituisce il `Response` originale, consentendo di leggere le intestazioni o il flusso di risposta.
- `fTxt` restituisce la stringa del corpo; se il corpo è vuoto, restituisce una stringa vuota.
- `fJson` restituisce il valore JSON analizzato; se il corpo è vuoto, restituisce `undefined`, mentre in caso di formato errato lancia un'eccezione di analisi.
- `fBin` restituisce un `Uint8Array`, adatto per leggere dati binari come i codici di verifica.
- `fRaw` restituisce `[status, bytes]`, ovvero rispettivamente il codice di stato numerico e un `Uint8Array`. Salta la verifica unificata dello stato HTTP e la callback di errore; in caso di errore di rete, lancia direttamente un'eccezione.

Le prime quattro funzioni condividono la gestione degli errori di `fReq`. In caso di fallimento della richiesta di rete, viene lanciato l'errore originale. Se lo stato HTTP è 2xx, 0, 301 o 304, viene restituita la risposta; per tutti gli altri stati, si attiva la callback di errore e viene lanciato il `Response` originale.
