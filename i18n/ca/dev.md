# Flux de treball de desenvolupament de components

Arquitectura de quatre nivells de components reutilitzables i bucle de desenvolupament tancat.

## 1. Capes i reutilització de codi comú

- Capa de primitives de plataforma [pkg/](../../pkg/): conté primitives del compilador, del temps d'execució i eines de construcció; no s'hi escriuen temes visuals ni lògica de negoci
- Capa d'eines en JS pur (`ui/<name>/`, amb nom en camelCase, com ara [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): conté comportaments en JS pur i lògica d'eines reutilitzables entre components; no inclou fitxers `_.styl` ni carpetes `demo/`, i pot participar com a mòdul de primera classe en `webc add` o importar-se com a fitxer únic via CDN. Al lloc de demostració, es classifica segons la seva funció en categories com ara «scripts purs» o «peticions i encaminament»
- Capa de components d'estil bàsic (classe `style`, nomenclatura PascalCase): com ara [Lg](../../ui/Lg/) (fitxes de disseny i material de vidre), [Bg](../../ui/Bg/) (fons de llenç sense costures), [Btn](../../ui/Btn/) (sistema unificat de botons), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` no conté cap exportació de JS, sinó que només importa com a efecte secundari el seu propi `_.styl` i els components d'estil bàsic
- Capa de components d'interacció i contingut (tipus `ui`, nomenclatura PascalCase): reutilitza components d'estil bàsic i mòduls d'eines JS pures, exporta interfícies de muntatge com a funcions pures i retorna manilles de desmuntatge o conjunts de control (en tups de diverses manilles, `unmount` va al final; amb 4 o més elements, es retorna un objecte amb noms)
- Capa d'assembllatge del lloc de presentació [site/](../../site/): conserva la configuració de pàgines [site.nt](../../site/site.nt), l'estructura Pug i els guions d'entrada; les interaccions, primitives i disposicions generals s'han de traslladar a `ui/` o `pkg/`
- Maquetació compartida per a demostracions [ui/_demo/](../../ui/_demo/): el directori amb prefix `_` conté funcions per generar dades d'exemple reutilitzables pels `demo/` dels components, així com estils de maquetació comuns (com ara `.DemoRow`, `.DemoCol` i `.DemoMsg`). El procés de compilació i distribució ignora automàticament els directoris amb prefix d'underscore

## 2. Esquelet i planificació de directoris

- Abans de crear-ne un de nou, consulta els components existents de [ui/](../../ui/) i l'[índex de components](./README.md#内置组件); reutilitza o amplia amb prioritat les capacitats bàsiques reutilitzables.
- Abans de tot, registra el nom al [grup de components](../../site/compGroup.js). A l'arrel del dipòsit, executa `bun new motionCurve` per crear un component de script pur en camelCase. El matalàs només genera `_.js` i `i18n/zh/README.md`. Substitueix la funció d'exemple i verifica per separat la importació independent i el cridant real. Pots consultar [ease](../../ui/ease/) i [textSegment](../../ui/textSegment/).
- Els components amb estils i demostracions s'anomenen en PascalCase; executa el següent comandament per generar el directori complet.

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
  - Operacions i consultes: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Esdeveniments i desinstal·lació: `$on`, `$esc`, `$root`, `$un` (agrega diverses funcions de desinstal·lació i garanteix una neteja idempotent), `$unPush` (només recull els manipuladors opcionals de desinstal·lació de tipus funció)
- Queda prohibit cridar `document.createElement` directament; per netejar o substituir nodes fills de llistes dinàmiques, fes servir `$rm` o `$clear` i no et depenguis de `.textContent = ''`, per garantir un comportament coherent entre el navegador i l'entorn de proves headless.
- Els components no poden enviar directament peticions de negoci. Els interfícies obligatoris es passen per posició a `init(load, submit)`; les callbacks d'una mateixa funcionalitat opcional es passen totes juntes per posició a `setXxx(a, b, c)`, registrant-se i desregistrant-se com a grup sencer. La demo proporciona dades locals; els llocs de producció injecten les seves pròpies callbacks de peticions. Un exemple complet es troba a la [Guia de desenvolupament de components](../../skill/webc.md).
- Els components que accepten llistes o etiquetes externes han de permetre carregadors de la forma `(lang) => ...` o oferir gestors d'actualització in situ com ara `init(title, item_li)`. L'estat independent s'actualitza mitjançant `setActive`, de manera que el canvi d'idioma produeixi una sincronització sense actualització de la pàgina i conservi l'estat d'interacció de l'usuari (vegeu [especificacions d'internacionalització i documentació](./i18n.md) per a més detalls).
- Les dependències entre components s'importen directament amb camins relatius (per exemple `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` resolen automàticament les dependències transitives.

## 4. Escriure estils i icones (`ui/<Comp>/_.styl`)

- Segueix les [normes de disseny d'estils i aspecte continu](./styl.md); reutilitza preferentment les fitxes de variables de `Lg` i els noms de classe de `Btn`/`Badge`; queda prohibit fer `@import` entre components.

## 5. Escriure demostració i documentació independents

- Les normes de demostració són a la [Guia de demostració i depuració](./demo.md); les normes d'entrades i README són a les [Normes de multilingüisme i documentació](./i18n.md).

## 6. Proves i acceptació visual

1. Afegeix proves unitàries dels nous components a [ui.component.test.js](../../test/ui.component.test.js); en cas de canvis en el directori `ui/` (afegits o eliminacions) o en les dependències entre components, actualitza simultàniament [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) i [cli.test.js](../../test/cli.test.js).
2. Executeu `bun test` per validar el comportament dels components, la construcció en dos passos (`dl` -> `pub`), la instal·lació de dependències amb `add` i la construcció del lloc de mostra.
3. Executeu `bun dev <Comp>` i `bun dev`, obriu `http://127.0.0.1:3000` al navegador per comprovar la vista d'escriptori (`1280x800`) i la vista mòbil (`390x844`).

## 7. Revisió i traducció multilingüe

- En contrastar amb les [normes de codi de JS](../../skill/js.md) i les [normes d'estil i de disseny sense costures](./styl.md), comproveu el codi duplicat i els conflictes de noms de classe.
- Un cop confirmada la versió definitiva de la documentació i dels termes en xinès, executeu `bun run tran` per generar de manera sincronitzada les versions en les altres llengües.
