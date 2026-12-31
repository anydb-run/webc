# Espandi il layer flottante vicino al pulsante di attivazione e ne gestisci i tempi di chiusura

Riutilizzabile da Select, SelectSearch, DropMenu e InputDate. Abbinato allo stile LgPanel di Lg, uniforma bordi, angoli arrotondati, sfondo e ombre. Il layer flottante usa lo strato superiore del browser per evitare di essere ritagliato dai contenitori con scorrimento. La parte chiamante è responsabile di contenuto, ruolo, evento di attivazione e focus dopo l'apertura.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` contiene il pulsante di attivazione `trigger` e il layer flottante `menu`. Il quarto parametro può specificare l'elemento di posizionamento; di default si usa il pulsante.
- Il quinto parametro `fit(menu, width, height)` può regolare le dimensioni della griglia in base alla larghezza della riga esterna e all'altezza disponibile, privilegiando la visualizzazione in alto.
- `isOpen()` restituisce lo stato corrente. L'attributo `aria-expanded` dell'elemento di attivazione indica lo stato di espansione; lo stile del layer flottante può essere selezionato tramite `:popover-open`. `position()` riposiziona dopo modifiche al contenuto.
- `close()` nasconde il layer; `dismiss()` restituisce inoltre il focus al pulsante. Premere Esc equivale a `dismiss()`. Il layer si nasconde cliccando all'esterno, spostando il focus fuori, scorrendo la riga esterna o modificando le dimensioni della finestra.
- `unmount()` nasconde il layer e rimuove gli listener; il nodo viene rimosso dalla parte chiamante.
