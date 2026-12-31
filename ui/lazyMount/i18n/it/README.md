# Caricamento asincrono di moduli e loader con riprova

Al caricamento viene mostrato immediatamente [Load](../Load/); in caso di errore compare un pulsante di riprova. Dopo la disinstallazione, i risultati tardivi vengono ignorati.

## Punti chiave per l'integrazione

I parametri obbligatori sono l'host e `loader(signal)`. Il caricatore restituisce un modulo; la funzione predefinita del modulo accetta l'host e può restituire una funzione di disinstallazione. Sia al completamento del caricamento sia dopo la visualizzazione del pulsante di riprova, viene eseguita la funzione facoltativa `onReady()`. `errTextGet()` fornisce il testo per la riprova. Dopo aver chiamato la funzione di disinstallazione, i moduli tardivi non verranno più montati.

## Esempio di utilizzo

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Caricamento fallito, fare clic per riprovare'
)
```

## Parametri e valori di ritorno

- `host`: nodo contenitore in cui montare il modulo
- `loader`: funzione di caricamento del modulo che restituisce una Promise `() => import(...)`, la quale deve esportare di default `(dom) => unmount`
- `onReady`: callback opzionale eseguita al completamento (dopo il montaggio riuscito o la visualizzazione del pulsante di riprova)
- `errTextGet`: funzione opzionale per ottenere il testo di errore `() => string`
- Restituisce la funzione di pulizia `unmount()`, che interrompe i caricamenti non ancora completati e disinstalla le viste figlie già montate

## Caricamento simultaneo di moduli e dati

`lazyView(host, load, render, failed?, onReady?, target?)` mostra lo stato di attesa in un contenitore dedicato. Ad ogni tentativo, un nuovo `AbortSignal` viene passato a `load`. In caso di successo viene chiamato `render(result)`, che può restituire una funzione di pulizia. Per personalizzare il pulsante di riprova, passare `failed(button, host)`. `target` specifica il nodo da contrassegnare come impegnato.

Chiamando `lazyDialog(card, load, render, failed?)` nel callback di rendering di [Box](../Box/), il popup viene subito messo a fuoco e contrassegnato con `aria-busy`. Passare la funzione di pulizia restituita al popup, così che alla chiusura la richiesta venga annullata.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montaggio su richiesta nel contenuto esistente

`lazyCached(host, un_li, [load, peek], render)` si usa insieme a [preload](../preload/). Se la cache è già presente, il rendering è sincrono; al primo caricamento, il progresso viene mostrato in un nodo temporaneo. In caso di errore di caricamento, cliccando per riprovare viene richiamata nuovamente la funzione di caricamento. Inserire la funzione di pulizia della vista figlio nella stessa `un_li` per liberarla insieme all'uscita dalla pagina. Se non è necessaria la lettura sincrona della cache, si può usare direttamente `lazySlot(host, un_li, load, render)`.

## Caricamento parallelo

`lazyGroup(host, un_li, load_li, render)` chiama contemporaneamente le varie funzioni di caricamento, condividendo un unico indicatore di caricamento. Una volta pronti tutti i risultati, `render` riceve l'array dei risultati nell'ordine originale. Se tutte le funzioni di caricamento restituiscono i dati in modo sincrono, il rendering avviene direttamente. In caso di fallimento di un elemento, l'intero gruppo può essere riprovato; in combinazione con [loadCached](../preload/) è possibile riutilizzare i risultati già ottenuti. Dopo la disinstallazione, i risultati tardivi vengono ignorati.

`lazyCached` e `lazySlot` hanno come valore predefinito per l'ultimo parametro opzionale `progress` il valore `true`. Per i contenuti aggiuntivi che non influiscono sulle operazioni principali, è possibile passare `false` per omettere l'indicatore di caricamento; in caso di fallimento, il pulsante di riprova verrà comunque visualizzato.
