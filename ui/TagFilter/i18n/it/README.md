# Selettore a discesa per filtrare le schede per tag

Idratare il menu a discesa `.TagFilter` restituito direttamente dal server (struttura DOM di `ui/Select`) rendendolo un `Select` interattivo; dopo la selezione di un tag, nascondere le `.TlCard` non corrispondenti all'interno dello scope e le `.TlYear` prive di schede visibili.

## Esempio di utilizzo

```js
// Lo scope restituito dalla pagina o clonato contiene .TagFilter e .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convenzioni

- I nodi delle opzioni `.Opt[data-val]`; un `data-val` vuoto indica tutti; `.OptTxt` è il nome del tag, `.OptMeta` (opzionale) indica il numero di articoli.
- Le schede `.TlCard[data-tag]` contengono gli slug dei tag separati da spazi.
- Restituisce una funzione di disinstallazione; il contenuto del drawer clonato può essere richiamato nuovamente, con filtri indipendenti per ciascuna istanza.
