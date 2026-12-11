# Guida alla scrittura e al debug delle demo

Ogni componente dispone di un'anteprima autonoma e indipendente in `ui/<Comp>/demo/`, senza dipendenze da backend né da catene di collegamento front-end, con supporto multilingua integrato, per facilitare il debug isolato e l'accettazione automatizzata tramite browser.

## 1. Norme per la scrittura delle demo (`ui/<Comp>/demo/`)

- Il file di ingresso `demo/_.js` esporta una funzione pura `(dom) => unmount`; alla disinstallazione, utilizzare `$un([...], () => $rm(dom, wrap))` per liberare il componente, le sottoscrizioni `i18n` e i nodi DOM.
- I testi della demo vanno scritti in `demo/i18n/zh/_.nt` e aggiornati in loco tramite `$i18n` (è vietato codificare stringhe in lingua naturale e non è consentito, in assenza di `demo/i18n/`, riutilizzare al di fuori il file `_.nt` del componente stesso).
- Per la disposizione dei contenitori generici, dare priorità al riutilizzo di [ui/_demo](../../ui/_demo/_.js) (ad es. `DemoRow`, `DemoCol`, `DemoMsg`); gli stili specifici della demo del componente vanno scritti in `demo/_.styl`. È vietato trasferire al contrario in `_.styl` del componente margini, sfondi o bordi destinati alla sola presentazione.
- È vietato scrivere `@import '../_.styl'` in `demo/_.styl` o eseguire `@import` tra componenti diversi; il componente da dimostrare e i suoi componenti dipendenti devono essere importati tramite `import` JS.
- Utilizzare dati simulati per mostrare lo stato principale e le interazioni tipiche, evitando elementi ripetitivi e ridondanti:
  - Nella demo non vanno ripetuti il nome del componente, lunghe descrizioni né pulsanti di commutazione lingua «Cinese / Inglese»
  - La barra superiore del sito mostra che [I18n](../../ui/I18n/) è già integrato; durante il debug di un singolo componente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) monta automaticamente in alto a destra un selettore di lingua globale.
  - I componenti a finestra modale (come [Box](../../ui/Box/)) devono attivarsi al clic di un pulsante e non aprirsi automaticamente al montaggio, coprendo l'intera pagina.

## 2. Comandi per il debug locale

- Avviare l'anteprima dell'intera libreria (la ricostruzione dell'indice e l'aggiornamento a caldo avvengono automaticamente quando si aggiungono o si modificano componenti o voci in `ui/`):

```sh
bun dev
```

- Avviare l'anteprima isolata di un singolo componente (con supporto HMR e aggiornamento a caldo delle voci):

```sh
bun dev Copy
```

- Accedere sempre tramite browser a `http://127.0.0.1:3000` (utilizzare `127.0.0.1` anziché `localhost`).

## 3. Checklist per l'accettazione nel browser

- Verificare che console e richieste di rete non presentino errori 4xx/5xx né eccezioni di script.
- Né su desktop (`1280x800`) né su mobile (`390x844`) devono comparire barre di scorrimento orizzontale.
- Al cambio di lingua (ad es. cinese / inglese / giapponese / arabo RTL), titolo della demo, pulsanti e testi di stato si aggiornano in loco e in sincronia.
- Schede, selezione a discesa, apertura e chiusura (Esc/overlay) delle finestre, feedback di copia, filtro di ricerca e navigazione da tastiera devono funzionare correttamente.
- Liste di schede, campi di input, blocchi di codice e pulsanti con icona devono avere bordi allineati, senza testo schiacciato o interruzioni di riga.
