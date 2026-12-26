# È possibile inserire manualmente o selezionare da un calendario il giorno, il mese e l'anno

Selezionare la precisione desiderata. Per la data di partenza utilizzare `InputDate`, per il mese di fatturazione `InputMonth` e per l'anno di laurea `InputYear`. Mese e anno non vengono completati con giorni o mesi fittizi.

```js
const departure = InputDate(form)
departure.init('Data di partenza')
```

## Inserimento e selezione

- Inserire `20280229`, `2028/2/29` o `2028-2-29`; dopo aver premuto Invio o lasciato il campo di input, il valore viene visualizzato uniformemente come `2028-02-29`. Le date non valide vengono mantenute come testo originale e viene mostrato un avviso; premendo Esc si ripristina l'ultimo valore valido.
- Cliccare sul calendario a destra o premere ↓ all'interno del campo di input per espanderlo. Cliccando sull'anno o sul mese nella parte superiore è possibile saltare direttamente alla selezione; i pulsanti destro e sinistro permettono di cambiare pagina. Ogni settimana inizia da lunedì.
- All'interno delle celle del calendario, utilizzare i tasti freccia per spostarsi, Page Up e Page Down per cambiare pagina, e Invio o Spazio per selezionare. Premendo Esc si chiude il calendario; durante la navigazione il valore selezionato non viene modificato.
- Nella parte inferiore è possibile cancellare il valore oppure, in base alla data locale del dispositivo, selezionare la data odierna, il mese corrente o l'anno in corso.

## Precisione e valori restituiti

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mese di fatturazione')
bill.setVal('2026-06')
graduation.init('Anno di laurea')
graduation.setVal('2024')
```

- Lo stesso modulo esporta per default `InputDate` e, tramite esportazione nominata, `InputMonth` e `InputYear`. Tutti e tre i punti di ingresso accettano un contenitore di montaggio e un callback opzionale `onChange(value)`.
- I valori sono rispettivamente `YYYY-MM-DD`, `YYYY-MM` e `YYYY`, con un intervallo di anni da 0001 a 9999. In caso di cancellazione, il valore è `''`. La notifica viene attivata solo quando cambia un valore valido inviato dall'utente.
- `init(label)` aggiorna l'etichetta flottante. Può essere richiamata nuovamente al cambio di lingua, mantenendo l'inserimento, la selezione e la posizione di navigazione.
- `setVal(text, notify = false)` scrive e formatta il valore. Restituisce `true` in caso di successo, `false` in caso di valore non valido, mantenendo il valore precedente. Passando `true` si attiva la notifica al variare del valore.
- `getVal()` restituisce l'ultimo valore valido inviato. `input` è il campo di input nativo e supporta l'impostazione di `name`, `required` e `disabled`. Per leggere il testo originale non inviato, utilizzare `input.value`.
- `unmount()` chiude il calendario e rimuove i nodi e i listener.
