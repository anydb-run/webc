# WebC

Componenti web minimali e funzionali, multilingua a tempo di compilazione a zero overhead a runtime e motore per siti statici HTML + isole dinamiche.

## Progettazione principale

- Nessuna accoppiamento con framework a runtime: i componenti esportano solo funzioni pure `(dom, ...args) => unmount` e pilotano direttamente il DOM nativo tramite la primitiva a granularità fine `$`
- Macro `$i18n` a tempo di compilazione: durante la build, i testi multilingue vengono compilati direttamente in pacchetti linguistici on-demand suddivisi in frantumi, con slot numerici e senza overhead da closure sparse
- Catena di distribuzione senza dipendenze: `webc dl` e `webc pub` generano il codice sorgente dei componenti che non richiede installazione npm, ma può essere importato direttamente tramite URL ESM nel browser o copiato localmente
- Priorità allo statico, isole dinamiche (SSG + Islands): la documentazione principale, la navigazione, l'indice dei componenti e le formule MathML vengono esportati come HTML semantico completo durante la build; ricerca, cambio lingua, copia del codice e sandbox dei componenti vengono potenziati progressivamente tramite isole leggere

> [!TIP]
> Eseguendo `bun dev` nel terminale è possibile visualizzare in anteprima in tempo reale questo sito all'indirizzo `http://127.0.0.1:3000`, con supporto per l'aggiornamento a caldo di file `.md`, `.pug` e `.nt`.

## Avvio rapido

```sh
bun dev
bun site --ext .html --preview
```
