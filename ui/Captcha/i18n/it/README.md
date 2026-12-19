# Selezione a punti del captcha a flusso luminoso

Segui l'ordine dei suggerimenti in alto e clicca in sequenza le tre figure nella nebulosa in movimento. Cliccando un numero già contrassegnato si annulla quel clic e tutti i successivi; il pulsante di aggiornamento cambia domanda.

Esegui `webc add Captcha` per installare il componente; domande e risultati di verifica vengono forniti tramite callback. Con il backend [hix](https://crates.io/crates/hix), esegui direttamente `webc add Captcha.hix`; consulta [Integrazione del captcha](https://webc.site/zh/ui/Captcha.hix).

## Integrazione predefinita

Dopo aver inizializzato le richieste del sito con [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` recupera automaticamente una domanda, apre [Box](https://webc.site/zh/ui/Box) e riprova la richiesta originale con la risposta. La pagina non deve più creare pop-up né registrare funzioni di invio.

## Integrazione indipendente

Il recupero della domanda e l'invio sono operazioni obbligatorie; ogni verifica viene inizializzata in modo indipendente.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valori restituiti dal recupero e dalla verifica

Entrambe le callback possono restituire direttamente un array o restituirlo in modo asincrono, sempre lo stesso array. Le costanti si importano da `./ui/Captcha/_.js`.

- `load(signal)` restituisce una domanda `[seed, round_li, width, height]`. `seed` è l'identificatore della domanda, restituito invariato al momento dell'invio; larghezza e altezza corrispondono ai pixel dell'immagine originale.
- In `round_li`, ogni round è `[kind, hint_li, image]`. Per le domande a selezione, il `kind` è `KIND_ICON` (codice 1). `hint_li` contiene i Blob SVG in ordine di clic; il numero di clic è `hint_li.length`. `image` è il Blob WebP dell'animazione.
- `submit(seed, click_li, signal)` riceve le coordinate dell'immagine originale, unite per round, come `[[x, y], ...]`. In caso di successo restituisce `[PASS]`. In caso di errore, restituendo `[RETRY]` il componente richiama `load`; restituendo `[RETRY, next]` mostra direttamente la domanda successiva. `next` ha lo stesso formato di ritorno di `load`.
- In caso di errore nella richiesta viene lanciata un'eccezione; se il componente è ancora montato, attende 3 secondi prima di recuperare una nuova domanda. Entrambe le callback ricevono un `AbortSignal`; alla disinstallazione la richiesta in corso viene interrotta.

## Montaggio e finestra pop-up

- `mount(dom, onDone?, challenge?)` restituisce una funzione di disinstallazione. Al superamento viene chiamata `onDone()`.
- `open(signal?, challenge?, dom?)` apre la finestra pop-up collegata; al superamento restituisce `true`, in caso di chiusura o interruzione restituisce `false`. È possibile passare una domanda già presente e un contenitore specifico per il pop-up.
- Per l'integrazione incorporata, usare `const unmount = mount(dom, onDone)` e chiamare `unmount()` al momento di lasciare la pagina.
- Se serve solo l'integrazione incorporata, si può usare l'esportazione predefinita `Captcha(dom, load, submit, onDone?, challenge?)`, passando le funzioni di recupero e invio nella stessa posizione.
- Passando una `challenge` già decodificata si può saltare il primo recupero della domanda.

## Demo locale

La demo carica i file statici dalla directory `/captcha/` del sito ed esegue in un Web Worker il codice Rust condiviso con il server. Layout, disegno delle particelle, codifica WebP dell'animazione e verifica tramite clic sono gestiti interamente nel browser, senza necessità di integrare interfacce applicative.

L'integrazione incorporata e la finestra pop-up mantengono ciascuna la propria domanda corrente. L'aggiornamento sostituisce la domanda precedente; in caso di risposta errata o di scadenza viene generata una nuova domanda. La chiusura del pop-up o la disinstallazione del componente termina il Worker corrispondente.

Per aggiornare la demo, eseguire `./wasm.sh` e `bun tests/wasm.js` nella directory `captcha_verify`, quindi copiare `captcha_verify.js` e `captcha_verify_bg.wasm` da `npm/` nella directory `public/captcha/` del sito.

Nell'integrazione definitiva, il server genera le domande e le risposte di verifica, mentre il browser riproduce direttamente l'animazione ricevuta. Il componente si limita a convertire le coordinate dell'immagine originale in base all'area della domanda; lo zoom o il cambio di riga non includono la barra di suggerimento nella posizione del clic.
