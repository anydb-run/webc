# Elenco con priorità e menu operativo

Vengono visualizzati in ordine decrescente di priorità; le voci con la stessa priorità mantengono l'ordine originale. Ideale per posizionare l'account corrente o i contatti principali nella prima riga. L'elenco originale non viene modificato.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Seleziona'])
  }
)
```

`render(item, { row, tools, menu, un_li })` viene eseguito una volta per ogni elemento. Assegna il contenuto principale a `row` e l'avatar o i pulsanti aggiuntivi a `tools`. L'area degli strumenti viene omessa automaticamente se vuota.

`menu([[pick, iconClass?], ...])` utilizza [DropMenu](https://webc.site/zh/ui/DropMenu); al momento della selezione chiama `pick(trigger)`. La funzione `init(title, label_li)` restituita permette di aggiornare il testo in loco. Aggiungi i listener aggiuntivi e le funzioni di pulizia dei sottocomponenti a `un_li`; al momento dell'uscita dalla pagina, chiama `unmount()`.

## Parametri ed esportazioni

`ManageList(dom, item_li, priority, render)` restituisce una funzione di disinstallazione.

- `dom` è il contenitore di montaggio, `item_li` è l'array di dati originale, `priority(item)` restituisce una priorità numerica. L'ordinamento stabile avviene in ordine decrescente e l'array originale non viene modificato.
- `render(item, context)` crea il contenuto per ogni elemento; `context` include `row`, `tools`, `menu` e `un_li`. `row` è il nodo della riga principale, `tools` è il nodo dell'area degli strumenti, `un_li` raccoglie i listener e le funzioni di pulizia dei sottocomponenti.
- `menu(action_li)` crea un menu operativo; ogni elemento di `action_li` è `[pick, iconClass?]`. Restituisce la funzione di inizializzazione di DropMenu `init(title, label_li)`.
