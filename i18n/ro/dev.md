# Fluxul de dezvoltare a componentelor

Arhitectură cu patru niveluri de componente reutilizabile și ciclu închis de dezvoltare.

## 1. Ierarhizare și reutilizarea codului comun

- Stratul de primitive de platformă [pkg/](../../pkg/): conține primitive DOM, reactivitate, compilatoare și instrumente de build; nu include teme vizuale sau logică de afaceri
- Stratul de instrumente JS pure (`ui/<name>/`, nume în camelCase mic, ex. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): conține comportamente și logică de instrumente JS pure reutilizate între componente; nu include `_.styl` și `demo/`, poate participa ca mod primar în `webc add`, import unic de fișier prin CDN și afișare în categoria „Instrumente JS pure" de pe site-ul de prezentare
- Stratul de componente de stil de bază (clasa `style`, denumire în PascalCase): de ex. [Lg](../../ui/Lg/) (token-uri de design și material sticlos), [Bg](../../ui/Bg/) (fundal de pânză seamless), [Btn](../../ui/Btn/) (sistem unificat de butoane), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` nu are nicio exportare JS, ci doar importuri cu efecte secundare pentru propriul `_.styl` și pentru componentele de stil de bază
- Stratul de componente de interacțiune
- Stratul de asamblare al site-ului de prezentare [site/](../../site/): păstrează configurația paginilor [site.nt](../../site/site.nt), scheletul Pug și scripturile de intrare; interacțiunile generale, primitivele și tipografia sunt relocate în `ui/` sau `pkg/`
- Tipografia comună de demo [ui/_demo/](../../ui/_demo/): directoarele cu prefixul `_` sunt utilizate exclusiv ca `demo/` al componentelor să reutilizeze stilurile de layout comune (ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`); fluxul de compilare și distribuire ignoră automat directoarele cu prefix de cratimă subliniată

## 2. Scaffolding și planificare a directoarelor

- Înainte de a crea componente noi, verificați componentele existente din [ui/](../../ui/) și [indicele de componente](./README.md#内置组件); prioritizați reutilizarea sau extinderea capabilităților de bază disponibile.
- Executați comanda pentru a genera scheletul de directoare; numele componentelor se scrie în PascalCase:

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
  - Operații și interogări: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Evenimente și demontare: `$on`, `$esc`, `$root`, `$un` (agregă mai multe funcții de demontare și asigură o curățare idempotentă)
- Nu apelați direct la `document.createElement`; la curățarea sau înlocuirea nodurilor fiice ale listelor dinamice, folosiți `$rm` sau `$clear`; nu faceți apel la `.textContent = ''`; asigurați o comportare identică în mediul de browser și în mediile de testare headless.
- Interfața de date este decuplată de backend; obținerea datelor și callback-urile de stare sunt transmise ca parametri; componentele care acceptă liste sau etichete externe trebuie să suporte un încărcător `(lang) => ...` sau să ofere handle-uri de actualizare in-place precum `setList`/`setLabels`/`setTitle`, asigurând sincronizarea modificărilor la comutare de limbă fără reîncărcare, păstrând starea de interacțiune a utilizatorului (a se vedea [Convenții de limbă și documentație](./i18n.md)).
- Dependențele între componente se importă direct prin căi relative (ex. `import '../Btn/_.js'` sau `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) și `webc add` vor rezolva automat dependențele tranzitive.

## 4. Scrierea stilurilor și a icoanelor (`ui/<Comp>/_.styl`)

- Respectați [convențiile de stil și design seamless](./styl.md); prioritizați reutilizarea jetonilor de variabile `Lg` și a numelor de clasă `Btn`/`Badge`; `@import` între componente este interzis.

## 5. Scrierea demonstrărilor și a documentației independente

- Convențiile de demo: a se vedea [Ghid de demo și debugare](./demo.md); convențiile de intrări și README: a se vedea [Convenții de limbă și documentație](./i18n.md).

## 6. Testare și acceptare vizuală

1. Completați testele unitare pentru componentele noi în [ui.components.test.js](../../test/ui.components.test.js); atunci când modificările implică adăugări/ștergeri în directorul `ui/` sau schimbări de dependențe între componente, actualizați simultan [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) și [cli.test.js](../../test/cli.test.js).
2. Rulați `bun test` pentru a verifica comportamentul componentelor, construirea în doi pași (`dl` -> `pub`), instalarea dependențelor `add` și construirea site-ului de prezentare.
3. Executați `bun dev <Comp>` și `bun dev`, apoi deschideți `http://127.0.0.1:3000` în browser pentru a verifica versiunea desktop (`1280x800`) și cea mobilă (`390x844`).

## 7. Verificare finală și traducere multilingvă

- Verificați codul duplicat și conflictele de nume de clase, comparând cu [Ghidul de codare JS](../../skill/js.md) și [Ghidul de stil și design integrat](./styl.md).
- După confirmarea versiunii finale a documentației și a termenilor în chineză, rulați `bun run tran` pentru a genera sincronizat versiunile în celelalte limbi.
