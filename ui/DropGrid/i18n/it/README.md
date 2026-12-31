# Menu di icone con disposizione automatica

Eseguire `webc add DropGrid`. Il pulsante circolare con triangolo espande il pannello delle icone, adatto per barre degli strumenti e finestre pop-up di accesso. Il pannello determina il numero di righe e colonne in base alla larghezza del contenitore, allo spazio residuo del viewport e all'etichetta più lunga; l'ultima riga è centrata. Se l'altezza non è sufficiente, è possibile scorrere.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Altre azioni', ['Copia', 'Condividi'])
```

- `DropGrid(dom, item_li, cls?)` dispone le icone in base alla larghezza di `dom`. `cls` indica lo stile del pulsante di attivazione, con `BtnC` come valore predefinito.
- Ciascun elemento è una coppia `[callback, nome_classe_icona]`; le icone si impostano tramite `.CopyIcon > .Ico`. `init(title, label_li)` aggiorna in modo sincronizzato il nome per gli screen reader del pulsante e il testo delle opzioni; un pannello già espanso viene ricalcolato.
- Con i tasti direzionali è possibile spostarsi tra le righe o lateralmente; Invio esegue l'azione, Esc chiude il pannello e restituisce il focus al pulsante. Il componente riutilizza la logica di posizionamento e chiusura di [DropMenu](https://webc.site/zh/ui/DropMenu). Prima di rimuoverlo, chiamare `unmount()`.
- Se è necessario visualizzare direttamente alcuni pulsanti all'esterno, utilizzare [DropBar](https://webc.site/zh/ui/DropBar).
