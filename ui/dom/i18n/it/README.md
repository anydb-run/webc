# Libreria minimalista di primitive native per il DOM Web

Set di strumenti nativi del browser per la manipolazione del DOM, il binding degli eventi e la pulizia idempotente, senza dipendenze di terze parti; sostituisce il codice boilerplate scritto a mano ed è compatibile con i test DOM headless.

## Punti chiave per l'integrazione

Dopo aver creato un nodo, utilizzare `$on` per salvare le funzioni di disassociazione di ciascun evento. Combinarle in una singola funzione di disinstallazione tramite `$un(un_li, onDone)`, che al momento dell'esecuzione rilascia le risorse in ordine inverso e successivamente chiama `onDone`. Quando è necessario sostituire la vista locale, `$unClear(un_li)` svuota solo la lista corrente, consentendo di continuare a raccogliere nuovi elementi.

## Esempio di utilizzo

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Conferma')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfacce esportate

- Creazione dei nodi: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (impostazione automatica di `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lettura e scrittura dei nodi: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operazioni sull'albero: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventi e pulizia: `$on(el, evt, fn, opt)` (supporta la mappatura `tap -> click` e i listener passivi di scroll), `$hub(target, evt, fn)` (basato su `WeakMap + Set`, condivide un unico listener nativo per evento del target e lo rimuove automaticamente quando il conteggio arriva a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` restituisce una funzione di disinstallazione richiamabile più volte. Al primo scaricamento, esegue prima in ordine inverso le funzioni di pulizia e poi rimuove il nodo radice.
- `$trimChildren(el, count)` mantiene i primi `count` elementi figli e rimuove gli elementi in eccesso in coda. Dopo l'aggiornamento della lista, è possibile riutilizzare i nodi esistenti.
- `$onEsc(el, close, enabled?)` impedisce la propagazione dell'evento al rilascio di Esc e chiama `close()`, ignorando l'azione durante la digitazione tramite input method. Se viene fornita una funzione di controllo, l'elaborazione avviene solo se `enabled()` restituisce true; in caso contrario, si lascia che il livello esterno gestisca l'evento. Restituisce la funzione di disassociazione.
- Da `dom/resize.js` viene importato di default `resizeBind`. `resizeBind(resize, ...el_li)` utilizza lo stesso `ResizeObserver` per monitorare più nodi e restituisce una funzione per interrompere il monitoraggio.
- Importa in modo nominato `watchLayout` da `dom/resize.js`. `watchLayout(onChange, ...el_li)` monitora simultaneamente le variazioni delle dimensioni degli elementi e l'evento di completamento del caricamento di `document.fonts`, restituendo una funzione di pulizia idempotente.
- Importa in modo nominale `onDetach` e `onLeave` da `dom/detach.js`. `onDetach(el, onRemove)` richiama una sola volta tramite un `MutationObserver` condiviso a caricamento pigro quando un nodo montato si stacca dal documento; `onLeave(el, onRemove)` unisce la rimozione del nodo e l'evento `pagehide` delle pagine non BFCache, garantendo che scatti solo una volta.

## Scorrimento, attesa e chiusura stratificata

- Importa `pointOn` in modo predefinito da `dom/point.js`. `pointOn(document, fn)` si abbona ai movimenti del puntatore su tutta la pagina. Passando un elemento al posto di `document`, si ricevono solo i movimenti su quell'elemento e i suoi discendenti. L'intera pagina condivide la stessa sorgente di input. Dove sono supportati gli aggiornamenti puntatore nativi, l'ascolto avviene una sola volta; negli altri ambienti un layer condiviso converte in modo uniforme gli input del mouse e del tocco. Il callback legge le stesse coordinate, il numero del puntatore, il tipo e l'elemento di destinazione. La funzione restituita dalla chiamata revoca l'abbonamento; quando l'ultimo sottoscrittore si ritira, l'ascolto viene disattivato.
- `$lang(el)` legge il tag linguistico proprio o del più vicino antenato. Se non dichiarato o con tag vuoto, restituisce `undefined`; è adatto da passare al tokenizzatore.
- `$pointX(rect, event, width = 1)` e `$pointY(rect, event, height = 1)` utilizzano direttamente il rettangolo già misurato e restituiscono separatamente la coordinata orizzontale o verticale, senza rileggere il layout.
- `$point(el, event, width = 1, height = 1)` converte la posizione del puntatore in coordinate interne all'elemento `[x, y]`. Per default restituisce le coordinate relative; specificando le dimensioni dell'immagine originale si ottengono le coordinate dell'immagine. Conserva i decimali e i valori fuori limite, facilitando i calcoli continui durante il trascinamento.
- `$motionReduce()` restituisce un oggetto media query corrispondente alla preferenza di sistema per «ridurre gli effetti dinamici». Leggere `.matches` per ottenere l'impostazione corrente e ascoltare l'evento `change` per rispondere alle modifiche. Se l'ambiente non dispone di `matchMedia`, restituisce `undefined`.
- `$reveal(view, item, block = 'nearest')` scorre solo il contenitore verticale specificato per rendere visibile l'opzione corrente. Specificando `'center'`, l'opzione viene centrata. Adatto a menu, risultati di ricerca e liste a discesa.
- `$busy(el, active)` imposta o rimuove `aria-busy`. `$loadBox(host, target?)` aggiunge un'animazione di attesa [Load](https://webc.site/zh/ui/Load) all'interno dell'elemento ospite e restituisce il nodo segnaposto. Per default contrassegna il segnaposto come in stato di caricamento; se viene fornito `target`, contrassegna invece quel contenitore. Al termine del caricamento, rimuove il segnaposto e azzera lo stato del contenitore esterno con `$busy(target, false)`.
- `$loadWait(task, signal)` mostra un `Load` flottante durante l'attesa del modulo di comparsa e restituisce il risultato della task originale. Prima dell'uso, importare `../Load/_.js`. L'animazione viene rimossa al termine della task o alla ricezione di un segnale di annullamento. L'importazione dinamica viene comunque completata; prima del montaggio, verificare `signal.aborted`.
- Da `dom/layer.js` viene importato di default `layerBind`. Quando un livello flottante viene aperto, chiamare `layerBind(mask, close)`; al momento della chiusura o della disinstallazione, eseguire la funzione di pulizia restituita. [Box](https://webc.site/zh/ui/Box) e [Side](https://webc.site/zh/ui/Side) condividono lo stesso ordine di chiusura; premendo Esc, ogni volta viene gestito solo il livello flottante aperto per ultimo. Omettere `close` blocca quel livello, evitando di chiudere accidentalmente quelli sottostanti.
