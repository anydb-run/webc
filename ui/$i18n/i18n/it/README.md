# Carica il dizionario su richiesta e aggiorna il componente in loco al cambio di lingua

I componenti si iscrivono al testo tramite `$i18n`. Più componenti condividono la lingua corrente; le schede della stessa origine si sincronizzano tramite `BroadcastChannel`. Quando sono necessari pulsanti per la selezione della lingua, utilizzare in combinazione con [I18n](../../../I18n/i18n/zh/README.md).

## Cambia lingua

I siti WebC e l'anteprima indipendente si inizializzano automaticamente. Quando si assembla un'applicazione autonomamente, impostare l'elenco delle lingue e la lingua di origine prima di montare i componenti. Se il terzo parametro viene omesso, `init` rileva automaticamente la lingua iniziale.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- All'uscita dell'applicazione, chiamare prima `un()` per annullare la propria iscrizione, quindi chiamare `unLang()` per chiudere il canale tra schede, pulire la cache e interrompere il collegamento al dizionario. Dopo un'inizializzazione ripetuta, la vecchia funzione di pulizia non chiuderà la nuova istanza.
- `init(lang_li, source, initial?)`: imposta l'elenco delle lingue disponibili e la lingua di origine; se `initial` viene omesso, viene rilevata automaticamente. Restituisce una funzione di pulizia. Una chiamata senza parametri interrompe l'ascolto, chiude il canale e svuota la cache.
- `LANG` e `LANG_LI` sono rispettivamente la lingua corrente e l'elenco delle lingue disponibili.
- `langDetect(lang_li, source, candidate?)` abbina in sequenza la lingua specificata, l'archiviazione locale e le preferenze del browser, per poi passare alla lingua di origine o al primo elemento dell'elenco.
- `onLang(fn)` chiama immediatamente la funzione una volta che le lingue sono già disponibili. Al momento della disinstallazione, chiamare la funzione `un()` restituita.
- `setLang(code)` aggiorna la lingua corrente e notifica gli iscritti. Impostare nuovamente la stessa lingua non provoca alcun aggiornamento.

## Testo dei componenti

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` richiede l'elaborazione del compilatore WebC. I parametri della callback corrispondono alle chiavi `_.nt` della lingua di origine del componente. Al momento della disinstallazione, chiamare `un()`. Durante l'esecuzione, le vecchie richieste restituite prima del cambio di lingua o dopo la disinstallazione vengono ignorate. Se la richiesta corrente fallisce, il testo già visualizzato viene mantenuto, l'errore viene stampato nella console e la cache relativa alla richiesta fallita viene eliminata. La lingua potrà essere ricaricata la volta successiva. I componenti installati direttamente o importati da CDN sono già stati compilati.

## Modalità di caricamento

- Per l'intero sito, utilizzare `setPacks(prefix, hash_li)`, dove `hash_li` segue lo stesso ordine dell'elenco delle lingue. `setProdLoad(load)` registra un caricatore personalizzato; `load(code)` restituisce una Promise che si risolve in un array bidimensionale ordinato per numero di componente, con le voci di ogni componente disposte secondo l'ordine di compilazione. Una nuova registrazione svuota la cache dei pacchetti linguistici dell'intero sito.
- `langWait(code)` pre-carica i pacchetti linguistici dell'intero sito. Legge la cache in base al risultato dell'abbinamento linguistico e lancia un errore in caso di fallimento del caricamento. In modalità sviluppo, importare da `$i18n/dev.js` la funzione `devWait(comp_key, code)` per pre-caricare il dizionario di un singolo componente.
- `i18nReg(comp_id, apply)` si iscrive al dizionario dell'intero sito; `i18nComp(meta_url, source, lang_li, base_rel, apply)` si iscrive al dizionario di un componente indipendente; `i18nDemo(source, lang_li, prefix, hash_li, apply)` si iscrive al dizionario della demo online. Tutte e tre restituiscono una funzione di pulizia; `apply` riceve l'array o l'oggetto di voci corrispondente al componente.
- `@webc.site/ui/$i18n/dev.js` esporta inoltre `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` e `devWatch(path, refresh = i18nDevDrop)`. `devWatch` restituisce una funzione di arresto che chiude automaticamente il flusso di eventi quando la pagina viene nascosta. Il codice sorgente dei componenti utilizza uniformemente `$i18n`; il compilatore di sviluppo seleziona automaticamente l'endpoint di sviluppo, mentre le versioni scaricate e quelle CDN non includono la logica di aggiornamento a caldo.
