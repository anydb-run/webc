# Casella di selezione per paesi o regioni, con ricerca

Espandi l'elenco per la selezione diretta, oppure immetti il nome nella lingua corrente, il nome in inglese, il codice di regione a due lettere o il prefisso telefonico per filtrare. Usa le frecce e Invio per confermare, Esc per annullare. Il campo mostra il nome localizzato; il callback restituisce un codice di regione stabile a due lettere.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` deduce per impostazione predefinita la regione iniziale dalla lingua dell'interfaccia corrente. Al cambio di lingua, le opzioni e il termine di ricerca in fase di digitazione vengono mantenuti.
- `input` è un campo di input nativo. `getVal()` restituisce il codice di regione confermato. `isEditing()` indica se è in corso una ricerca.
- `setVal(code, notify = false)` aggiorna la selezione; per impostazione predefinita non attiva il callback. `unmount()` rimuove il nodo, i listener e la sottoscrizione alla lingua.
- Il selettore riutilizza l'interazione da tastiera e la barra di scorrimento virtuale di [SelectSearch](https://webc.site/zh/ui/SelectSearch). Condivide i dati di [country](https://webc.site/zh/ui/country) con [InputPhone](https://webc.site/zh/ui/InputPhone). Ogni regione viene visualizzata una sola volta; le regioni che condividono lo stesso prefisso telefonico possono essere selezionate separatamente.
