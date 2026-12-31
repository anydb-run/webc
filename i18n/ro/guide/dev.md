# Procesul de dezvoltare a componentelor

Arhitectura reutilizabilă pe patru niveluri a componentelor și bucla închisă de dezvoltare.

## 1. Stratificare și reutilizarea codului comun

- Nivelul de primitive de platformă [pkg/](../../../pkg/): stochează compilatorul, primitivele de runtime și instrumentele de build; nu conține teme vizuale sau logică de business.
- Nivelul de utilitare pur JS (`ui/<name>/`, denumire camelCase, de exemplu [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): stochează comportamente și logici utilitare pur JS reutilizabile între componente; nu conține `_.styl` sau `demo/` și poate fi utilizat ca modul de primă clasă în `webc add` sau importat ca fișier unic prin CDN; în site-ul de prezentare este clasificat în funcție de utilizare în categorii precum „Scripturi pure" sau „Cereri și rutare".
- Nivelul de componente de stil de bază (clasa `style`, denumire PascalCase): de exemplu [Lg](../../../ui/Lg/) (token-uri de design și material sticlă), [Bg](../../../ui/Bg/) (fundal de tip pânză fără cusături), [Btn](../../../ui/Btn/) (sistem unificat de butoane), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` nu exportă nicio logică JS, ci doar importă ca efect secundar propriul `_.styl` și componentele de stil de bază.
- Nivelul de componente de interacțiune și conținut (clasa `ui`, denumire PascalCase): reutilizează componentele de stil de bază și modulele utilitare pur JS, exportă interfețe de montare bazate pe funcții pure și returnează handle-uri de dezmontare sau colecții de control (în cazul unui tuple de mai multe handle-uri, `unmount` se plasează la final; pentru 4 sau mai multe elemente, se returnează un obiect cu nume).
- Nivelul de asamblare a site-ului de prezentare [site/](../../../site/): păstrează configurația paginii [site.nt](../../../site/site.nt), scheletul Pug și scripturile de intrare; toate componentele de interacțiune generice, primitivele și aranjamentele sunt coborâte în `ui/` sau `pkg/`.
- Aranjamente de demonstrație partajate [ui/_demo/](../../../ui/_demo/): directorul cu prefixul `_` este utilizat pentru a reutiliza funcții de generare a datelor de exemplu și stiluri de layout comune în `demo/` componentelor (de exemplu `.DemoRow`, `.DemoCol`, `.DemoMsg`); procesul de compilare și distribuție ignoră automat directoarele cu prefix de tip underscore.

## 2. Schiță și planificare a structurii directorului

- Înainte de a crea o componentă nouă, consultați componentele existente din [ui/](../../../ui/) și [Ghidul rapid al componentelor](../../../skill/ls.md); prioritar se reutilizează sau se extind capacitățile de bază deja disponibile.
- Schița actualizează automat [gruparea componentelor](../../../site/compGroup.js). Utilitarele cu denumire camelCase sunt incluse în `cat_js`, iar componentele cu denumire PascalCase în `cat_ui`; se poate specifica și o grupare existentă cu `--cat`. Rulați `bun new motionCurve` în rădăcina depozitului pentru a crea o componentă de tip script pur cu denumire camelCase. Schița generează doar `_.js` și `i18n/zh/README.md`. Înlocuiți funcțiile de exemplu și verificați separat importul independent și apelarea din partea consumatorului. Puteți consulta [ease](../../../ui/ease/) și [textSegment](../../../ui/textSegment/).
- Componentele care includ stiluri și demonstrații folosesc denumiri PascalCase; rulați comanda de mai jos pentru a genera structura completă a directorului.

```sh
bun new Alert
```

- Convenții privind structura directorului:
  - `ui/<Comp>/_.js`: punctul de intrare principal al componentei
  - `ui/<Comp>/_.styl`: stilurile componentei
  - `ui/<Comp>/demo/`: punct de intrare pentru previzualizare independentă și intrări de demonstrație `demo/i18n/zh/_.nt` (`dl`/`pub` și `add` sunt ignorate automat)
  - `ui/<Comp>/i18n/zh/_.nt`: intrări în limba chineză pentru componentă (conțin doar textul folosit de componenta însăși)
  - `ui/<Comp>/i18n/zh/README.md`: documentația în limba chineză a componentei
  - `ui/<Comp>/svg/`: pictograme SVG utilizate de componentă (se creează la nevoie)

## 3. Scrierea logicii componentei (`ui/<Comp>/_.js`)

- Înainte de dezvoltare, citiți [Standardele de codare JS](../../../skill/js.md) (funcții pure fără `class`, funcții arrow, declararea combinată a `const`, variabilele de tip listă care se termină în `_li`, comentarii în limba engleză).
- Nodurile, interogările și curățarea se importă în mod unitar din [dom](../../../ui/dom/) (`../dom/_.js`):
  - Containere și etichete: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operații și interogări: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Evenimente și dezmontare: `$on`, `$esc`, `$root`, `$un` (agregare mai multe funcții de dezmontare și asigurarea curățării idempotente), `$unPush` (colectează doar handle-urile opționale de dezmontare de tip funcție)
- Este interzisă apelarea directă a `document.createElement`; la curățarea sau înlocuirea subnodurilor dintr-o listă dinamică, utilizați `$rm` sau `$clear`, nu vă bazați pe `.textContent = ''`, pentru a asigura un comportament consecvent atât în browser, cât și în mediile de testare headless.
- Componentele nu au voie să efectueze direct cereri de business. Interfețele necesare se transmit prin poziție în `init(load, submit)`; callback-urile pentru aceeași funcționalitate opțională se transmit o singură dată prin poziție în `setXxx(a, b, c)`, pentru înregistrarea și anularea întregului set. Demonstrația furnizează date locale; site-ul final injectează propriile callback-uri de cerere. Un exemplu complet se găsește în [Ghidul de dezvoltare a componentelor](../../../skill/webc.md).
- Componentele care acceptă liste sau etichete externe trebuie să suporte un încărcător de tip `(lang) => ...` sau să ofere un handler de actualizare pe loc, cum ar fi `init(title, item_li)`. Starea independentă se actualizează prin `setActive`, asigurând sincronizarea fără reîncărcare la schimbarea limbii și păstrarea stării interacțiunii utilizatorului (vezi [Specificații privind multilingvismul și documentația](./i18n.md)).
- Dependențele între componente se importă direct prin căi relative (de exemplu, `import '../Btn/_.js'` sau `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) și `webc add` rezolvă automat dependențele transitive.

## 4. Scrierea stilurilor și a pictogramelor (`ui/<Comp>/_.styl`)

- Respectați [Specificațiile privind stilurile și designul fără cusur](./styl.md), reutilizând prioritar token-urile de variabile `Lg` și clasele `Btn`/`Badge`. Este interzisă utilizarea `@import` între componente.

## 5. Scrierea demonstrațiilor independente și a documentației

- Specificațiile pentru demonstrații se găsesc în [Ghidul de demonstrații și depanare](./demo.md), iar cele pentru intrări și README în [Specificațiile privind multilingvismul și documentația](./i18n.md).

## 6. Testarea și acceptarea vizuală

1. Adăugați teste unitare pentru componenta nouă în [ui.component.test.js](../../../test/ui.component.test.js). La adăugarea sau ștergerea de conținut în directorul `ui/` sau la modificarea dependențelor între componente, actualizați simultan [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) și [cli.test.js](../../../test/cli.test.js).
2. Rulați `bun test` pentru a verifica comportamentul componentei, build-ul în doi pași (`dl` -> `pub`), instalarea dependențelor prin `add` și build-ul site-ului de prezentare.
3. Executați `bun dev <Comp>` și `bun dev`, apoi deschideți `http://127.0.0.1:3000` în browser pentru a verifica versiunea de desktop (`1280x800`) și cea mobilă (`390x844`).

## 7. Revizuirea și traducerea multilingvă

- Revizuiți codul duplicat și conflictele de nume de clase comparativ cu [Specificațiile de codare JS](../../../skill/js.md) și [Specificațiile privind stilurile și designul fără cusur](./styl.md).
- După confirmarea versiunii finale a documentației și a intrărilor în chineză, rulați `bun run tran` pentru a genera sincronizat versiunile în celelalte limbi.
