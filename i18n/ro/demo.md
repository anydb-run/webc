# Ghid pentru scrierea și depanarea demonstrativelor

Fiecare componentă conține o previzualizare autonomă și autoconținută în `ui/<Comp>/demo/`, fără nicio precondiție de backend, facilitând depanarea independentă și acceptarea prin automatizare în browser.

## 1. Specificații pentru scrierea demonstrativelor (`ui/<Comp>/demo/`)

- Fișierul de intrare `demo/_.js` exportă funcția pură `(dom) => unmount`, care la deșarcare curăță componenta și abonările la evenimente.
- Stilurile de aspect pentru demonstrație se scriu în `demo/_.styl`; este interzis să adăugați în `_.styl` al componentei proprii spații, fundaluri sau margini destinate exclusiv afișării.
- Este interzis să scrieți `@import '../_.styl'` sau `@import` între componente în `demo/_.styl`; componenta demonstrată și componentele dependente se importă prin `import` JS.
- Utilizați date simulată pentru a prezenta stări centrale și interacțiuni tipice, evitând elemente redundante și repetate:
  - Nu repetați în demo numele componentei, descrieri lungi sau buton de comutare a limbii «chineză / English»
  - Bara de sus a site-ului de prezentare integrează deja [I18n](../../ui/I18n/); la depanarea unei componente individuale cu `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) montează automat comutatorul global de limbă în colțul din dreapta sus
  - Componentele de tip dialog modal (cum ar fi [Box](../../ui/Box/)) se declanșează prin clic pe buton; nu le lăsați să apară automat la montare, ascunzând întreaga pagină

## 2. Comandă de depanare locală

- Porniți previzualizarea stației de afișare a întregii biblioteci:

```sh
bun dev
```

- Porniți previzualizarea izolată a unui singur component (suportă HMR și actualizarea în timp real a intrărilor):

```sh
bun dev Copy
```

- Accesați uniform în browser `http://127.0.0.1:3000` (folosiți `127.0.0.1` în loc de `localhost`).
- După adăugarea sau ștergerea unui director de componente în `ui/`, trebuie repornit `bun dev` pentru ca memoria cache a indexului de directoare să reevalueze toate componentele.

## 3. Listă de verificare pentru acceptarea în browser

- Verificați dacă în consolă și în cererile de rețea nu apar erori 4xx/5xx sau excepții de script.
- Nu trebuie să apară derulare orizontală în afara ecranului nici pe desktop (`1280x800`), nici pe mobil (`390x844`).
- Filele, selecțiile din listele derulante, deschiderea ferestrelor pop-up, închiderea prin Esc/mască, feedback-ul la copiere, filtrarea prin căutare și navigarea cu tastatura trebuie să funcționeze normal.
- Listele de carduri, câmpurile de introducere, blocurile de cod și butoanele cu pictograme trebuie să aibă alinierea marginilor corectă, fără text comprimat sau trecere la rând nou.
