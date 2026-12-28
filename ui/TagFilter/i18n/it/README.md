# Selettore a discesa per filtrare le schede per tag

Idratare il menu a discesa `.TagFilter` restituito direttamente dal server (struttura DOM di `ui/Select`) rendendolo un `Select` interattivo; dopo la selezione di un tag, nascondere le `.TlCard` non corrispondenti all'interno dello scope e le `.TlYear` prive di schede visibili.

## Punti chiave dell'integrazione

Fornire a `tagFilter(scope)` il nodo radice che include sia la barra di filtri sia le card della timeline. La filtrazione ha effetto esclusivamente su tale contenitore. Colonna principale e drawer vengono ciascuno associati una volta; in fase di distruzione, chiamare rispettivamente le proprie funzioni di pulizia. Il secondo parametro facoltativo specifica il valore del tag inizialmente selezionato; se omesso, si intendono tutti.

## Esempio di utilizzo

```js
// Lo scope restituito dalla pagina o clonato contiene .TagFilter e .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convenzioni

- I nodi delle opzioni `.Opt[data-val]`; un `data-val` vuoto indica tutti; `.OptTxt` è il nome del tag, `.OptMeta` (opzionale) indica il numero di articoli.
- Le schede `.TlCard[data-tag]` contengono gli slug dei tag separati da spazi.
- Restituisce una funzione di disinstallazione; il contenuto del drawer clonato può essere richiamato nuovamente, con filtri indipendenti per ciascuna istanza.
