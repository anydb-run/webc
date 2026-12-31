# Ghid pentru redactarea și depanarea demonstrărilor

Fiecare componentă dispune de o previzualizare independentă, autoneagroată, în `ui/<Comp>/demo/`, fără dependențe de backend și adaptată la mai multe limbi, pentru a facilita depanarea independentă și acceptarea automatizată în browser.

## 1. Convenții de redactare a demonstrărilor (`ui/<Comp>/demo/`)

- Fișierul de intrare `demo/_.js` exportă funcția pură `(dom) => unmount`; la dezabonare, `$unRoot(wrap, [...])` curăță componenta, abonamentele `i18n` și nodurile DOM.
- Textele demonstrației se scriu în `demo/i18n/zh/_.nt` și se reîmprospătează pe loc prin `$i18n` (este interzisă codificarea în dur a șirurilor în limbaj natural, iar reutilizarea `_.nt` al componentei propriu-zise nu este permisă atunci când nu există `demo/i18n/`).
- Pentru aranjamentul contenerdorilor generice, se preferă reutilizarea din [ui/_demo](../../../ui/_demo/_.js) (ex. `DemoRow`, `DemoCol`, `DemoMsg`); stilurile specifice demonstrației componentei se scriu în `demo/_.styl`, iar marginile, fundalul sau bordurile destinate doar prezentării nu se transcriu invers în `_.styl` al componentei.
- Este interzisă folosirea `@import '../_.styl'` sau a unui `@import` inter-componente în `demo/_.styl`; componenta demonstrată și componentele depinse se importă prin `import` în JS.
- Folosiți date simulare pentru a prezenta stările-cheie și interacțiunile tipice, evitând elementele redundante:
  - Nu repetați numele componentei, descrierile lungi sau butonul de comutare a limbii „chineză / engleză" în demonstrație
  - Bara superioară a site-ului de prezentare integrează deja [I18n](../../../ui/I18n/); la depanarea unei singure componente cu `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) montează automat comutatorul global de limbi în colțul din dreapta-sus.
  - Componentele de tip dialog modal (ex. [Box](../../../ui/Box/)) se declanșează prin click pe buton; nu le lăsați să se deschidă automat la montare, acoperind întreaga pagină.

## 2. Comenzi de depanare locală

- Porniți previzualizarea site-ului de prezentare pentru întreaga bibliotecă (indexul se reconstruiește și reîmprospătarea caldă are loc automat la adăugarea sau modificarea componentelor din `ui/` și a termenilor):

```sh
bun dev
```

- Porniți previzualizarea izolată pentru o singură componentă (cu suport HMR și actualizare caldă a termenilor):

```sh
bun dev Copy
```

- Accesați uniform `http://127.0.0.1:3000` în browser (folosiți `127.0.0.1`, nu `localhost`).

## 3. Lista de verificare în browser

- Verificați că în consolă și în cererile de rețea nu apar erori 4xx/5xx sau excepții de script.
- Nu există derulare orizontală nici pe desktop (`1280x800`), nici pe mobil (`390x844`).
- La comutarea dintre limbi (ex. chineză / engleză / japoneză / arabă RTL), titlurile, butoanele și textele de stare ale demonstrației se reîmprospătează pe loc, sincron.
- Filele, listele derulabile, deschiderea și închiderea (Esc / suprapunere) a dialogurilor, feedback-ul la copiere, filtrarea prin căutare și navigarea cu tastatura funcționează corect.
- Listele de carduri, câmpurile de intrare, blocurile de cod și butoanele de iconișă au marginile aliniate; textul nu este comprimat sau rupt necontrolat.
