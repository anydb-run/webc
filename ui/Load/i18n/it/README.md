# Animazione di caricamento in puro CSS

È sufficiente importare `Load` separatamente per visualizzare l'animazione di caricamento ad anello. Se la pagina ha già importato `Lg`, ne verranno ereditati la palette colori e lo sfondo in vetro; è inoltre possibile impostare il colore dell'anello tramite `--c-load`. Il componente si adatta automaticamente all'impostazione di sistema per la riduzione degli effetti dinamici ed è esportato senza runtime JS.

## Punti chiave per l'integrazione

Inserire il nodo `Load` nell'area in attesa; all'avvio della richiesta impostare `aria-busy` sul contenitore, al termine rimuovere l'indicatore e ripristinare lo stato. Nei pulsanti usare `Load Sm` e impostare contestualmente l'attributo nativo `disabled`, lasciando al chiamante la decisione di quando ripristinarlo.

## Esempio di utilizzo

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrizione delle classi di stile

- `.Load`: indicatore di caricamento ad anello predefinito `24x24px`
- `.Load.Sm`: indicatore compatto `16x16px` per uso in linea o con dimensioni da pulsante
- `.Load.Big`: indicatore di caricamento ben visibile `36x36px`
- `.LoadBox` centra l'animazione di caricamento all'interno dell'area di contenuto, con altezza minima predefinita di `120px`.
- `.LoadBox.LoadFloat` visualizza l'animazione di caricamento al centro della viewport, adatta alla fase in cui il codice del popup non è ancora stato scaricato e nella pagina non è ancora presente un contenitore per il popup. Non intercetta i clic.
