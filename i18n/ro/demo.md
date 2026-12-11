# Ghid de scriere și depanare a demonstrațiilor

Fiecare componentă are o previzualizare autoconținută și independentă în `ui/<Comp>/demo/`, fără nicio dependență prealabilă de backend și cu adaptare multilingvă, facilitând depanarea independentă și acceptarea automatizată în browser.

## 1. Standarde pentru scrierea demonstrațiilor (`ui/<Comp>/demo/`)

- Fișierul de intrare `demo/_.js` exportă funcția pură `(dom) => unmount`; la dezinstalare, folosiți `$un([...], () => $rm(dom, wrap))` pentru a curăța componenta, abonările `i18n` și nodurile DOM.
- Textul demonstrației se scrie în `demo/i18n/zh/_.nt` și se actualizează pe loc prin `$i18n` (interzisă codificarea fixă a șirurilor în limbi naturale; de asemenea, interzisă reutilizarea transfrontieră a fișierului `_.nt` al componentei însăși atunci când nu există `demo/i18n/`).
- Pentru aranjamentul containerelor generice, se reutilizează prioritar [ui/_demo](../../ui/_demo/_.js) (cum ar fi `DemoRow`, `DemoCol`, `DemoMsg`); stilurile specifice demonstrației componentei se scriu în `demo/_.styl`. Interzisă introducerea în `_.styl`-ul componentei a spațierii, fundalului sau chenarelor destinate exclusiv afișării.
- Interzisă utilizarea `@import '../_.styl'` sau a `@import`-urilor între componente în `demo/_.styl`; componenta demonstrată și componentele dependente se importă prin `import` JS.
- Folosiți date simulate pentru a afișa stările principale și interacțiunile tipice, evitând elementele repetitive și redundante:
  - Nu repetați în demo numele componentei, descrierile lungi sau butoanele de comutare a limbii („chineză / English")
  - Bara de sus a site-ului de demonstrații integrează deja [I18n](../../ui/I18n/); la depanarea unei singure componente cu `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) va monta automat comutatorul global de limbă în colțul din dreapta sus.
  - Componentele de tip fereastră modală (cum ar fi [Box](../../ui/Box/)) se declanșează prin clic pe un buton; nu le faceți să apară automat la montare, acoperind întreaga pagină.

## 2. Comenzi de depanare locală

- Porniți previzualizarea site-ului de demonstrații pentru întreaga bibliotecă (la adăugarea sau modificarea componentelor și intrărilor din `ui/`, indexul se reconstruiește automat, iar actualizările se aplică în timp real):

```sh
bun dev
```

- Porniți previzualizarea izolată a unei singure componente (suportă HMR și actualizări în timp real ale intrărilor):

```sh
bun dev Copy
```

- Accesați uniform în browser `http://127.0.0.1:3000` (folosiți `127.0.0.1`, nu `localhost`).

## 3. Listă de verificare pentru acceptarea în browser

- Verificați că în consolă și în cererile de rețea nu apar erori 4xx/5xx sau excepții de script.
- Nu trebuie să apară derulare orizontală sau depășire nici pe desktop (`1280x800`), nici pe mobil (`390x844`).
- La comutarea între limbi diferite (de exemplu, chineză / engleză / japoneză / arabă RTL), titlul demonstrației, butoanele și textul de stare se actualizează sincron pe loc.
- Filele, selecțiile din liste derulante, deschiderea ferestrelor pop-up, închiderea prin Esc/mască, feedback-ul la copiere, filtrarea prin căutare și navigarea cu tastatura trebuie să funcționeze normal.
- Marginile listelor de carduri, câmpurilor de introducere, blocurilor de cod și butoanelor cu pictograme trebuie să fie aliniate, fără text comprimat sau trecere la rând nou.
