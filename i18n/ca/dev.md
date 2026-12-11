# Flux de treball de desenvolupament de components

Arquitectura de quatre nivells de components reutilitzables i bucle de desenvolupament tancat.

## 1. Capes i reutilització de codi comú

- Capa de primitives de plataforma [pkg/](../../pkg/): conté primitives DOM, reactivitat, compilador i eines de construcció; no inclou temes visuals ni lògica de negoci
- Capa d'eines JS pures (`ui/<name>/`, nomenclatura camelCase, com [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): conté comportaments i lògica d'eines JS pures reutilitzades entre components; no inclou `_.styl` ni `demo/`; pot participar com a mòdul de primer nivell en `webc add`, importació de fitxer únic per CDN i la categoria «Eines JS pures» al lloc de presentació
- Capa de components d'estil bàsic (classe `style`, nomenclatura PascalCase): com ara [Lg](../../ui/Lg/) (fitxes de disseny i material de vidre), [Bg](../../ui/Bg/) (fons de llenç sense costures), [Btn](../../ui/Btn/) (sistema unificat de botons), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` no conté cap exportació de JS, sinó que només importa com a efecte secundari el seu propi `_.styl` i els components d'estil bàsic
- Capa de components d'interacció i contingut (tipus `ui`, nomenclatura PascalCase): reutilitza components d'estil bàsic i mòduls d'eines JS pures, exporta interfícies de muntatge com a funcions pures i retorna manilles de desmuntatge o conjunts de control (en tups de diverses manilles, `unmount` va al final; amb 4 o més elements, es retorna un objecte amb noms)
- Capa d'assembllatge del lloc de presentació [site/](../../site/): conserva la configuració de pàgines [site.nt](../../site/site.nt), l'estructura Pug i els guions d'entrada; les interaccions, primitives i disposicions generals s'han de traslladar a `ui/` o `pkg/`
- Disposició de demostració compartida [ui/_demo/](../../ui/_demo/): els directoris amb prefix `_` només s'usen perquè els `demo/` dels components reutilitzin estils de disposició comuns (com `.DemoRow`, `.DemoCol`, `.DemoMsg`); els processos de compilació i distribució ignoren automàticament els directoris amb prefix de guionet baix

## 2. Esquelet i planificació de directoris

- Abans de crear-ne un de nou, consulta els components existents de [ui/](../../ui/) i l'[índex de components](./README.md#内置组件); reutilitza o amplia amb prioritat les capacitats bàsiques reutilitzables.
- Executa el comand per generar l'esquelet del directori; el nom del component s'ha d'escriure en PascalCase:

```sh
bun new Alert
```

- Convencions d'estructura de directoris:
  - `ui/<Comp>/_.js`: entrada principal del component
  - `ui/<Comp>/_.styl`: estils del component
  - `ui/<Comp>/demo/`: entrada de visualització independent i entrades de demostració de `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` les ignoren automàticament)
  - `ui/<Comp>/i18n/zh/_.nt`: entrades en xinès del component (només text utilitzat pel propi component)
  - `ui/<Comp>/i18n/zh/README.md`: documentació en xinès del component
  - `ui/<Comp>/svg/`: icones SVG pròpies del component (creades segons necessitat)

## 3. Escriure la lògica del component (`ui/<Comp>/_.js`)

- Abans de desenvolupar, llegeix les [normes de codi JS](../../skill/js.md) (funcions pures sense `class`, funcions de fletxa, declaracions `const` combinades, variables de llista acaben en `_li`, comentaris en anglès).
- Els nodes, les consultes i la neteja s'importen de manera unificada des de [dom](../../ui/dom/) (`../dom/_.js`) com a primitives:
  - Contenidors i etiquetes: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacions i consultes: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Esdeveniments i desmuntatge: `$on`, `$esc`, `$root`, `$un` (agrega diverses funcions de desmuntatge i garanteix una neteja idempotent)
- Queda prohibit cridar `document.createElement` directament; per netejar o substituir nodes fills de llistes dinàmiques, fes servir `$rm` o `$clear` i no et depenguis de `.textContent = ''`, per garantir un comportament coherent entre el navegador i l'entorn de proves headless.
- Decopla les interfícies de dades del backend; la recollida de dades i les callbacks d'estat es passen per paràmetre. Els components que accepten llistes o etiquetes externes han de admetre un carregador `(lang) => ...` o oferir manilles d'actualització in situ com `setList`/`setLabels`/`setTitle`, de manera que el canvi d'idioma sincronitzi els canvis sense recarregar i mantingui l'estat d'interacció de l'usuari (vegeu [Normes de multilingüisme i documentació](./i18n.md)).
- Les dependències entre components s'importen directament amb camins relatius (per exemple `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` resolen automàticament les dependències transitives.

## 4. Escriure estils i icones (`ui/<Comp>/_.styl`)

- Segueix les [normes de disseny d'estils i aspecte continu](./styl.md); reutilitza preferentment les fitxes de variables de `Lg` i els noms de classe de `Btn`/`Badge`; queda prohibit fer `@import` entre components.

## 5. Escriure demostració i documentació independents

- Les normes de demostració són a la [Guia de demostració i depuració](./demo.md); les normes d'entrades i README són a les [Normes de multilingüisme i documentació](./i18n.md).

## 6. Proves i acceptació visual

1. Afegeix proves unitàries del nou component a [ui.components.test.js](../../test/ui.components.test.js); si s'afegeix, es suprimeix o es modifica el directori `ui/` o canvien dependències entre components, actualitza també [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) i [cli.test.js](../../test/cli.test.js).
2. Executeu `bun test` per validar el comportament dels components, la construcció en dos passos (`dl` -> `pub`), la instal·lació de dependències amb `add` i la construcció del lloc de mostra.
3. Executeu `bun dev <Comp>` i `bun dev`, obriu `http://127.0.0.1:3000` al navegador per comprovar la vista d'escriptori (`1280x800`) i la vista mòbil (`390x844`).

## 7. Revisió i traducció multilingüe

- En contrastar amb les [normes de codi de JS](../../skill/js.md) i les [normes d'estil i de disseny sense costures](./styl.md), comproveu el codi duplicat i els conflictes de noms de classe.
- Un cop confirmada la versió definitiva de la documentació i dels termes en xinès, executeu `bun run tran` per generar de manera sincronitzada les versions en les altres llengües.
