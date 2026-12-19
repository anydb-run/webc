# Abilitare il CAPTCHA per le richieste hix

Il backend Rust di [hix](https://crates.io/crates/hix) utilizza [hix_captcha](https://crates.io/crates/hix_captcha) per gestire le richieste di CAPTCHA e [captcha_verify](https://crates.io/crates/captcha_verify) per generare e verificare le domande. Sul frontend, l'esecuzione di `webc add Captcha.hix` installa contemporaneamente il componente CAPTCHA e le dipendenze di rete.

## Demo locale

Nella directory `demo` del repository Hix, eseguire `./build.sh`, quindi avviare `PORT=18762 ./target/debug/hix_demo`. La demo interattiva di questa pagina ottiene le domande reali tramite `POST /captcha` e mostra le dimensioni dell'immagine della domanda e la dimensione del WebP. Una volta completata la selezione, viene chiamato `todo.verify` per la verifica da parte di Rust. In caso di risposta errata, viene fornita una nuova domanda, mentre i dati delle attività in sospeso rimangono invariati.

Se si desidera solo un'esperienza all'interno del browser, aprire la demo offline di [Captcha](https://webc.site/zh/ui/Captcha).

## Configurazione predefinita per l'intero sito

Dopo aver eseguito `webc add api`, chiamare [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` è già associato al popup del CAPTCHA. Si occupa esclusivamente di configurare la funzione di acquisizione delle domande; la risposta viene restituita dall'adattatore alla RPC originale.

Le richieste che richiedono verifica vengono messe in coda in sequenza. Il popup si apre e il componente CAPTCHA viene caricato solo al turno della richiesta corrente, durante il quale viene visualizzato `Load`. Dopo l'annullamento di una richiesta o il disconnessione del sito, il CAPTCHA non più valido non viene montato.

## Abilitare il CAPTCHA separatamente

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalizzare l'acquisizione delle domande

Modificare `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registra la funzione di acquisizione delle domande e restituisce una funzione di disconnessione. La funzione predefinita `load(signal)` riceve un `AbortSignal` e restituisce un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Selezione tramite punti luminosi

Per impostazione predefinita, ogni domanda prevede un turno. Il componente passa direttamente al browser l'animazione WebP restituita dal server, che la riproduce mostrando in sequenza tre icone di suggerimento. Una volta completata la selezione, l'adattatore codifica l'identificativo della domanda e le coordinate dell'immagine originale come risposta e riprova la chiamata corrente. Il cambio di domanda rilascia gli indirizzi temporanei dell'animazione e delle icone di suggerimento precedenti.

## Risultati dell'acquisizione e dell'invio

- Il corpo della risposta a `POST /captcha` contiene la domanda in formato binario hix. L'adattatore la decodifica in `[seed, round_li, width, height]` e la passa a [Captcha](https://webc.site/zh/ui/Captcha). In caso di errore della richiesta, viene generata un'eccezione.
- `send(answer)` riprova la RPC originale utilizzando la risposta codificata. Se il CAPTCHA si presenta nuovamente, restituisce i byte della domanda; un array di byte vuoto indica la necessità di acquisire una nuova domanda. Il ritorno di `true` segnala la conclusione del flusso CAPTCHA; il risultato o l'errore della RPC originale viene comunque ricevuto dal chiamante originario.
- Per le richieste normali o in streaming, quando il primo frame riceve `STATE_CAPTCHA`, il popup si apre automaticamente. Se una domanda è già disponibile viene mostrata direttamente; una nuova richiesta a `POST https://api.example.com/v1/captcha` viene inviata solo in assenza della domanda o al clic su aggiorna.
- Il client riprova separatamente la chiamata originale e scrive la risposta nel campo `extra_li` del corpo della richiesta, con tipo `EXTRA_CAPTCHA_ANSWER`. La risposta viene utilizzata direttamente in formato binario, mentre le altre estensioni rimangono invariate. In caso di risposta errata, la domanda viene sostituita nello stesso popup. Quando è necessaria una verifica prima di inviare la richiesta di business, chiamare `reqCap` o `streamCap`.
- Le richieste multiple aprono i popup in sequenza, ciascuna inviando la propria risposta. Alla chiusura del popup, la relativa richiesta termina con `AbortError`. Prima di cambiare sito, chiamare `unset()` per chiudere il popup, annullare la coda e disconnettere la configurazione.
