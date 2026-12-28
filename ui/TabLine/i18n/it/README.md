# Barra di schede con trattini brevi

Eseguire `webc add TabLine`. Adatta per passare tra diverse visualizzazioni nella stessa area, ad esempio «Letture recenti» e «I miei preferiti». La scheda attiva è indicata con testo scuro e un trattino breve. Se è necessario un pannello dei contenuti integrato o salvare la selezione, si può usare [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Cronologia letture', ['Letture recenti', 'I miei preferiti'])
```

- `TabLine(dom, value_li, active_val, onChange)` monta le schede in ordine; i valori possono essere numeri o stringhe. La pagina si occupa di renderizzare autonomamente il contenuto iniziale.
- `init(title, label_li)` imposta in un'unica operazione il nome per l'accessibilità della barra di schede e il testo di ciascuna scheda. Chiamarla nuovamente al cambio di lingua per mantenere la selezione e il focus.
- Cambiare scheda facendo clic o premendo i tasti freccia sinistra/destra; `Home` e `End` spostano la selezione rispettivamente all'inizio e alla fine. Quando il valore selezionato cambia, viene chiamato `onChange(value, keyboard)`, senza che sia necessario restituire alcun valore. `keyboard` indica che il cambio è avvenuto tramite i tasti freccia o Home/End, utile per ripristinare il focus dopo aver ricostruito un modulo.
- `setVal('saved')` esegue un cambio attivo; `setVal('saved', false)` sincronizza solo lo stato di selezione. Al momento di lasciare la pagina, chiamare `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combina questo componente con [DropChoice](https://webc.site/zh/ui/DropChoice). La password per dispositivi mobili e l'accesso tramite SMS condividono la stessa scheda, mentre il menu a discesa indica il metodo attualmente in uso.
