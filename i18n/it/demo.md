# Guida alla scrittura e al debug delle demo

Ogni componente dispone di un'anteprima autonoma e autocontenuta sotto `ui/<Comp>/demo/`, senza alcuna dipendenza dal backend, per facilitare il debug indipendente e l'accettazione tramite automazione del browser.

## 1. Convenzioni per le demo (`ui/<Comp>/demo/`)

- Il file di ingresso `demo/_.js` esporta una funzione pura `(dom) => unmount`; al dismontaggio vanno puliti i componenti e le sottoscrizioni di evento.
- Gli stili di layout della demo vanno scritti in `demo/_.styl`; è vietato riversare spaziature, sfondi o bordi di sola presentazione nello `_.styl` del componente stesso.
- È vietato scrivere `@import '../_.styl'` o `@import` inter-componente in `demo/_.styl`; il componente in demo e le sue dipendenze vanno importati tramite `import` JS.
- Mostrare stati chiave e interazioni tipiche con dati simulati, evitando elementi ridondanti:
  - Non ripetere nel demo i nomi dei componenti, le lunghe descrizioni o il pulsante di cambio lingua «Cinese / Inglese»
  - La barra superiore del sito di anteprima ha già integrato [I18n](../../ui/I18n/); durante il debug di un singolo componente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) monta automaticamente in alto a destra il selettore di lingua globale
  - I componenti a modale (es. [Box](../../ui/Box/)) vanno attivati al clic di un pulsante; non aprirsi automaticamente al montaggio oscurando l'intera pagina

## 2. Comandi di debug locale

- Avviare l'anteprima del sito di presentazione dell'intera libreria:

```sh
bun dev
```

- Avviare l'anteprima isolata di un singolo componente (con HMR e hot-reload delle voci):

```sh
bun dev Copy
```

- Nel browser, accedere uniformemente a `http://127.0.0.1:3000` (usare `127.0.0.1` anziché `localhost`).
- Dopo aver aggiunto o rimosso una directory di componente sotto `ui/`, occorre riavviare `bun dev` perché la cache dell'indice directory riesamini tutti i componenti.

## 3. Checklist di accettazione nel browser

- Verificare che in console e nelle richieste di rete non compaiano codici 4xx/5xx o eccezioni di script.
- Nessuna barra di scorrimento orizzontale in overflow né su desktop (`1280x800`) né su mobile (`390x844`).
- Schede, menu a tendina, apertura di modali e chiusura con Esc/sfondo, feedback di copia, ricerca con filtro e navigazione da tastiera devono essere tutte funzionanti.
- Liste di card, input, blocchi di codice e pulsanti a icona: bordi allineati, nessun testo compresso o a capo forzato.
