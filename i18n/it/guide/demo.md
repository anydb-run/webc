# Guida alla stesura e alla messa a punto delle demo

Ogni componente dispone di un'anteprima autonoma e autocontenuta sotto `ui/<Comp>/demo/`, senza prerequisiti backend e con supporto multilingua, per facilitare la messa a punto autonoma e l'accettazione automatizzata via browser.

## 1. Convenzioni per la stesura delle demo (`ui/<Comp>/demo/`)

- Il file di ingresso `demo/_.js` esporta la funzione pura `(dom) => unmount`; allo smontaggio si usa `$unRoot(wrap, [...])` per liberare componenti, abbonamenti `i18n` e nodi DOM.
- I testi delle demo vanno scritti in `demo/i18n/zh/_.nt` e aggiornati in loco tramite `$i18n` (è vietato hardcodare stringhe in lingua naturale, così come non è consentito riutilizzare i file `_.nt` del componente quando la cartella `demo/i18n/` non esiste).
- Per l'impaginazione dei contenitori generici, riutilizzare prioritariamente [ui/_demo](../../../ui/_demo/_.js) (ad es. `DemoRow`, `DemoCol`, `DemoMsg`); gli stili esclusivi delle demo dei componenti vanno scritti in `demo/_.styl`, senza riportare retroattivamente spaziature, sfondi o bordi di presentazione nello stesso `_.styl` del componente.
- Non scrivere `@import '../_.styl'` o `@import` tra componenti in `demo/_.styl`; i componenti da dimostrare e le relative dipendenze vanno importati tramite `import` JS.
- Utilizzare dati simulati per mostrare gli stati principali e le interazioni tipiche, evitando elementi ridondanti:
  - Non ripetere nella demo il nome del componente, descrizioni estese o pulsanti di cambio lingua tipo 「中文 / English」
  - La barra superiore del sito di demo integra già [I18n](../../../ui/I18n/); durante la messa a punto di un singolo componente con `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) monta automaticamente il selettore di lingua globale nell'angolo in alto a destra
  - I componenti a modale (ad es. [Box](../../../ui/Box/)) vengono attivati dal clic su un pulsante: non farli aprire automaticamente al montaggio per non coprire l'intera pagina

## 2. Comandi per la messa a punto locale

- Avviare l'anteprima del sito di demo dell'intera libreria (all'aggiunta o modifica di componenti e voci in `ui/`, indicizzazione e hot reload vengono eseguiti automaticamente):

```sh
bun dev
```

- Avviare l'anteprima isolata di un singolo componente (con supporto HMR e aggiornamento caldo delle voci):

```sh
bun dev Copy
```

- Nel browser, accedere sempre a `http://127.0.0.1:3000` (usare `127.0.0.1` anziché `localhost`).

## 3. Checklist di accettazione nel browser

- Verificare che in console e nelle richieste di rete non vi siano errori 4xx/5xx né eccezioni di script.
- Sia su desktop (`1280x800`) che su mobile (`390x844`), non deve verificarsi overflow della barra di scorrimento orizzontale.
- Al cambio di lingua (ad es. cinese / inglese / giapponese / arabo RTL), titoli, pulsanti e testi di stato della demo si aggiornano in loco in sincronia.
- Tab, menu a tendina, apertura di modali e chiusura tramite Esc/sovrapposizione, feedback di copia, filtro di ricerca e navigazione da tastiera si attivino tutti correttamente.
- Liste di card, campi di input, blocchi di codice e pulsanti con icone siano allineati sui bordi, senza testo compresso o a capo forzato.
