# Binding bidirezionale tra il localStorage e lo stato della pagina

Nel browser, associa stringhe per nome di chiave. Riutilizza [store](https://webc.site/zh/ui/store) per leggere e scrivere nel localStorage, [rx](https://webc.site/zh/ui/rx) per sincronizzare le istanze nella stessa pagina e [dom](https://webc.site/zh/ui/dom) per condividere il listener di storage tra le schede.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` accetta un nome di chiave non vuoto e una funzione di aggiornamento. Al primo binding, viene chiamato immediatamente `apply(value)`. In assenza di una registrazione o se lo storage non è disponibile, viene passata una stringa vuota.
- `save(value)` scrive la stringa e notifica gli altri binding con lo stesso nome, senza riscrivere all'istanza che ha originato l'operazione. I valori duplicati non generano notifiche. In caso di modifica o cancellazione di una registrazione da un'altra scheda, la chiave viene riletta.
- Utilizza nomi di chiave diversi per campi diversi. Anche quando lo storage non è disponibile, è comunque possibile sincronizzare le istanze già montate sulla pagina corrente.
- `unbind()` interrompe il binding e disabilita la funzione di scrittura restituita in questa chiamata. Può essere chiamata più volte.
