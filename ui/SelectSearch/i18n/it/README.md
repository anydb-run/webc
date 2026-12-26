# Dropdown a selezione singola che supporta la ricerca per nome, codice abbreviato e alias

Inserisci una parola chiave per filtrare le opzioni; conferma con i tasti freccia e Invio, oppure seleziona con il mouse o il touchscreen. Esc annulla la modifica e ripristina l'opzione precedente. Quando si esce dal campo di input, un contenuto corrispondente in modo esatto viene confermato automaticamente. Il pannello fluttuante si posiziona tramite [dropPanel](https://webc.site/zh/ui/dropPanel); per le liste lunghe si riutilizza la barra di scorrimento virtuale di [Scroll](https://webc.site/zh/ui/Scroll) e l'altezza si adatta automaticamente al contenuto dopo il filtraggio.

```js
const city = SelectSearch(form)
city.init('Città', [['tokyo', 'Tokyo'], ['paris', 'Parigi']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroporto', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` viene montato all'interno di `dom`. Quando l'utente conferma una nuova opzione, viene chiamato `onChange(value)`. Per impostazione predefinita, il pannello fluttuante ha la stessa larghezza del campo di input; è anche possibile passare una riga di un modulo combinato come elemento di allineamento.
- `init(label, item_li, value?)` aggiorna in loco l'etichetta e le opzioni. Ogni elemento è `[valore_univoco, nome, codice_abbreviato?, lista_alias?]`; tutti i campi sono stringhe e la lista degli alias è un array di stringhe. Il nome supporta la corrispondenza parziale, mentre il codice abbreviato e gli alias supportano la corrispondenza per prefisso. Se viene impostato un codice abbreviato, dopo la selezione viene visualizzato quest'ultimo, con il nome sovrapposto.
- Omettendo `value`, la selezione corrente viene mantenuta; in caso di disattivazione, viene selezionato il primo elemento. Una lista vuota disabilita il campo di input. Durante l'aggiornamento della lista, la parola chiave attualmente digitata viene conservata.
- `input` è il campo di input nativo. `getVal()` restituisce il valore confermato; in caso di lista vuota, restituisce una stringa vuota. `isEditing()` indica se è presente un input non ancora confermato.
- `setVal(value, notify = false)` imposta l'opzione; per impostazione predefinita non attiva il callback. I valori non esistenti vengono ignorati.
- `unmount()` chiude il pannello fluttuante e pulisce i nodi, i listener e le sottoscrizioni relative alla lingua.
