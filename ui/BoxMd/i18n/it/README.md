# Leggere Markdown in un popup

Eseguire `webc add BoxMd`, per visualizzare accordi utente, documentazione di aiuto e pagine informative. Al momento della chiamata, passare l'indirizzo del file Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` riutilizza [Box](https://webc.site/zh/ui/Box) e [Md](https://webc.site/zh/ui/Md). Per impostazione predefinita, viene montato sul nodo radice della pagina; alla chiusura, ripristina il focus precedente. `await BoxMd(url)` restituisce `false`. Il popup è destinato esclusivamente alla lettura: la chiusura non invia alcuna registrazione di consenso.

- Il componente effettua una richiesta `GET` all'indirizzo del documento; se il server risponde con successo, restituisce direttamente il testo Markdown. Il componente legge il corpo tramite `Response.text()`; in caso di problemi di rete o risposte non 2xx viene visualizzato un pulsante di riprova.
- `$LANG` nell'indirizzo viene sostituito con la lingua corrente, ad esempio `/legal/zh/terms.md`. Quando si cambia lingua all'interno del popup, il contenuto viene ricaricato e la richiesta precedente viene interrotta.
- Il titolo di primo livello della prima riga del documento viene visualizzato sopra il corpo del testo. I link relativi e le immagini si basano sulla directory del documento.
- Il popup occupa al massimo il 76% dell'altezza della viewport; l'area di scorrimento del testo al massimo il 68%. I documenti brevi si riducono in base al contenuto; quelli lunghi vengono scorciati tramite la barra di scorrimento virtuale di [Scroll](https://webc.site/zh/ui/Scroll), che supporta trascinamento, rotellina e tocco.
- All'apertura del popup viene immediatamente visualizzato [Load](https://webc.site/zh/ui/Load); contemporaneamente il documento viene richiesto e i componenti di rendering e scorrimento vengono caricati secondo necessità. In caso di fallimento è possibile riprovare. Premendo `Esc` si chiude solo il popup più in alto. Per la chiusura manuale, utilizzare l'esportazione nominata `mdDialog(url, dom?)`, che restituisce `[result, close]`. Chiamare `close()` per chiudere il popup e `await result` per attendere la sua chiusura.
