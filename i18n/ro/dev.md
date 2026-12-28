# Fluxul de dezvoltare a componentelor

Arhitectură cu patru niveluri de componente reutilizabile și ciclu închis de dezvoltare.

## 1. Ierarhizare și reutilizarea codului comun

- Stratul de primitive al platformei [pkg/](../../pkg/): stochează compilatorul, primitivele de runtime și instrumentele de build; nu se scriu teme vizuale sau logică de business
- Stratul de utilitare pur JS (`ui/<name>/`, denumire în camelCase, de ex. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): stochează comportamente și logici utilitare pur JS reutilizabile între componente; nu conține `_.styl` sau `demo/`, poate fi utilizat ca modul de primă clasă în `webc add` sau importat ca fișier unic prin CDN; pe site-ul de demonstrație este clasificat în funcție de utilizare în categorii precum „Scripturi pure" sau „Cereri și rutare"
- Stratul de componente de stil de bază (clasa `style`, denumire în PascalCase): de ex. [Lg](../../ui/Lg/) (token-uri de design și material sticlos), [Bg](../../ui/Bg/) (fundal de pânză seamless), [Btn](../../ui/Btn/) (sistem unificat de butoane), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` nu are nicio exportare JS, ci doar importuri cu efecte secundare pentru propriul `_.styl` și pentru componentele de stil de bază
- Stratul de componente de interacțiune
- Stratul de asamblare al site-ului de prezentare [site/](../../site/): păstrează configurația paginilor [site.nt](../../site/site.nt), scheletul Pug și scripturile de intrare; interacțiunile generale, primitivele și tipografia sunt relocate în `ui/` sau `pkg/`
- Layout comun pentru demonstrații [ui/_demo/](../../ui/_demo/): directorul cu prefixul `_` este utilizat în `demo/`-urile componentelor pentru a partaja funcții de generare a datelor de exemplu și stiluri de layout comune (cum ar fi `.DemoRow`, `.DemoCol`, `.DemoMsg`); procesul de compilare și distribuție ignoră automat directoarele cu prefix de tip underscore

## 2. Scaffolding și planificare a directoarelor

- Înainte de a crea componente noi, verificați componentele existente din [ui/](../../ui/) și [indicele de componente](./README.md#内置组件); prioritizați reutilizarea sau extinderea capabilităților de bază disponibile.
- Mai întâi, înregistrați numele în [Gruparea de componente](../../site/compGroup.js). Rulați `bun new motionCurve` în directorul rădăcină al depozitului pentru a crea o componentă de script pură cu nume în camelCase mic. Scaffold-ul generează doar `_.js` și `i18n/zh/README.md`. Înlocuiți funcția de exemplu și verificați separat importul independent și punctele de apel reale. Puteți consulta [ease](../../ui/ease/) și [textSegment](../../ui/textSegment/).
- Componentele cu stiluri și demonstrații folosesc nume în camelCase mare; rulați comanda de mai jos pentru a genera directorul complet.

```sh
bun new Alert
```

- Convenții pentru structura directorului:
  - `ui/<Comp>/_.js`: punctul de intrare principal al componentei
  - `ui/<Comp>/_.styl`: stilurile componentei
  - `ui/<Comp>/demo/`: intrare de previzualizare independentă și intrări de demo din `demo/i18n/zh/_.nt` (`dl`/`pub` și `add` sunt ignorate automat)
  - `ui/<Comp>/i18n/zh/_.nt`: intrări în chineză ale componentei (se includ doar textele utilizate de corpul componentei)
  - `ui/<Comp>/i18n/zh/README.md`: documentație în chineză pentru componentă
  - `ui/<Comp>/svg/`: icoane SVG interne ale componentei (create după necesitate)

## 3. Scrierea logicii componentei (`ui/<Comp>/_.js`)

- Înainte de dezvoltare, citiți [convențiile de cod JS](../../skill/js.md) (funcții pure fără `class`, funcții săgeată, declarații `const` îmbinate, variabile de listă terminând cu `_li`, comentarii în engleză).
- Nodurile, interogările și curățarea se importă unificat din [dom](../../ui/dom/) (`../dom/_.js`) ca primitive:
  - Containere și etichete: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operațiuni și interogări: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Evenimente și dezabonare: `$on`, `$esc`, `$root`, `$un` (agregare a mai multor funcții de dezabonare și garantarea curățării idempotente), `$unPush` (colectare doar a handle-urilor opționale de tip funcție pentru dezabonare)
- Nu apelați direct la `document.createElement`; la curățarea sau înlocuirea nodurilor fiice ale listelor dinamice, folosiți `$rm` sau `$clear`; nu faceți apel la `.textContent = ''`; asigurați o comportare identică în mediul de browser și în mediile de testare headless.
- Componentelor li se interzice emiterea directă a cererilor de business. Interfațele obligatorii se transmit prin poziție către `init(load, submit)`; callback-urile pentru aceeași funcționalitate opțională se transmit o singură dată, prin poziție, către `setXxx(a, b, c)`, pentru înregistrarea și dezactivarea grupului complet. Demo-ul oferă date locale, iar site-ul de producție injectează propriile callback-uri de cerere. Pentru un exemplu complet, consultați [Ghidul de dezvoltare a componentelor](../../skill/webc.md).
- Componentele care acceptă liste sau etichete externe trebuie să suporte un încărcător de tip `(lang) => ...` sau să ofere un handler de actualizare pe loc, cum ar fi `init(title, item_li)`; starea independentă se actualizează prin `setActive`, pentru a asigura sincronizarea modificărilor fără reîncărcare la schimbarea limbii și păstrarea stării interacțiunii utilizatorului (pentru detalii, consultați [Specificațiile pentru multilingvism și documentație](./i18n.md)).
- Dependențele între componente se importă direct prin căi relative (ex. `import '../Btn/_.js'` sau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) și `webc add` vor rezolva automat dependențele tranzitive.

## 4. Scrierea stilurilor și a icoanelor (`ui/<Comp>/_.styl`)

- Respectați [convențiile de stil și design seamless](./styl.md); prioritizați reutilizarea jetonilor de variabile `Lg` și a numelor de clasă `Btn`/`Badge`; `@import` între componente este interzis.

## 5. Scrierea demonstrărilor și a documentației independente

- Convențiile de demo: a se vedea [Ghid de demo și debugare](./demo.md); convențiile de intrări și README: a se vedea [Convenții de limbă și documentație](./i18n.md).

## 6. Testare și acceptare vizuală

1. Adăugați testele unitare pentru componentele noi în [ui.component.test.js](../../test/ui.component.test.js); la adăugarea sau ștergerea din directorul `ui/` sau la modificări în dependențele între componente, actualizați corespunzător [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) și [cli.test.js](../../test/cli.test.js).
2. Rulați `bun test` pentru a verifica comportamentul componentelor, construirea în doi pași (`dl` -> `pub`), instalarea dependențelor `add` și construirea site-ului de prezentare.
3. Executați `bun dev <Comp>` și `bun dev`, apoi deschideți `http://127.0.0.1:3000` în browser pentru a verifica versiunea desktop (`1280x800`) și cea mobilă (`390x844`).

## 7. Verificare finală și traducere multilingvă

- Verificați codul duplicat și conflictele de nume de clase, comparând cu [Ghidul de codare JS](../../skill/js.md) și [Ghidul de stil și design integrat](./styl.md).
- După confirmarea versiunii finale a documentației și a termenilor în chineză, rulați `bun run tran` pentru a genera sincronizat versiunile în celelalte limbi.
