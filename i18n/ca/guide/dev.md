# Procés de desenvolupament de components

Arquitectura de components reutilitzables en quatre capes i bucle tancat de desenvolupament.

## 1. Capes i reutilització de codi comú

- Capa de primitives de plataforma [pkg/](../../../pkg/): conté el compilador, les primitives d'entorn d'execució i les eines de construcció; no s'hi escriuen temes visuals ni lògica de negoci
- Capa d'eines en JS pur (`ui/<name>/`, amb nomenclatura camelCase, com ara [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): conté comportaments en JS pur i lògica d'eines reutilitzables entre components; no inclou `_.styl` ni `demo/`, i pot participar com a mòdul de primera classe en `webc add` o importar-se com a fitxer únic via CDN. Al lloc de demostració, es classifica segons l'ús en categories com ara «scripts purs» o «peticions i encaminament»
- Capa de components d'estil bàsic (classes `style`, amb nomenclatura PascalCase): per exemple, [Lg](../../../ui/Lg/) (fitxes de disseny i material de vidre), [Bg](../../../ui/Bg/) (fons de llenç sense costures), [Btn](../../../ui/Btn/) (sistema unificat de botons), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); el fitxer `_.js` no exporta cap JS, sinó que només importa com a efecte secundari el seu propi `_.styl` i els components d'estil bàsic
- Capa de components d'interacció i contingut (classes `ui`, amb nomenclatura PascalCase): reutilitza components d'estil bàsic i mòduls d'eines en JS pur; exporta interfícies de funcions pures per muntar i retorna un manipulador de desmuntatge o un conjunt de controls (quan hi ha múltiples manipuladors, `unmount` va al final; si n'hi ha quatre o més, retorna un objecte amb noms)
- Capa de muntatge del lloc de demostració [site/](../../../site/): conserva la configuració de pàgines [site.nt](../../../site/site.nt), l'esquelet Pug i els scripts d'entrada; totes les interaccions generals, les primitives i la maquetació es desplacen a `ui/` o `pkg/`
- Maquetació compartida per a demostracions [ui/_demo/](../../../ui/_demo/): els directoris amb prefix `_` s'utilitzen perquè els `demo/` dels components reutilitzin funcions de generació de dades d'exemple i estils de maquetació comuns (com ara `.DemoRow`, `.DemoCol` i `.DemoMsg`); el procés de compilació i distribució ignora automàticament els directoris amb prefix d'underscore

## 2. Eines de generació i planificació del directori

- Abans de crear-ne un de nou, consulteu els components existents a [ui/](../../../ui/) i la [Guia ràpida de components](../../../skill/ls.md); prioritzeu la reutilització o l'ampliació de les capacitats bàsiques que ja hi hagi.
- L'eina de generació actualitza automàticament [els grups de components](../../../site/compGroup.js). Les eines amb nomenclatura camelCase s'assignen a `cat_js`, i els components amb nomenclatura PascalCase a `cat_ui`; també podeu especificar un grup existent mitjançant `--cat`. Executeu `bun new motionCurve` a l'arrel del repositori per crear un component de script pur amb nomenclatura camelCase. L'eina només genera `_.js` i `i18n/zh/README.md`. Substituïu les funcions d'exemple i comproveu tant la importació independent com l'ús real. Podeu prendre com a referència [ease](../../../ui/ease/) i [textSegment](../../../ui/textSegment/).
- Els components amb estils i demostració utilitzen nomenclatura PascalCase. Executeu el comandament següent per generar el directori complet.

```sh
bun new Alert
```

- Convencions de l'estructura del directori:
  - `ui/<Comp>/_.js`: punt d'entrada principal del component
  - `ui/<Comp>/_.styl`: estils del component
  - `ui/<Comp>/demo/`: punt d'entrada per a la previsualització independent i entrada de demostració `demo/i18n/zh/_.nt` (`dl`, `pub` i `add` s'ignoren automàticament)
  - `ui/<Comp>/i18n/zh/_.nt`: entrades en xinès del component (només s'hi inclou el text utilitzat pel propi component)
  - `ui/<Comp>/i18n/zh/README.md`: documentació en xinès del component
  - `ui/<Comp>/svg/`: icones SVG d'ús propi del component (crear segons calgui)

## 3. Escriptura de la lògica del component (`ui/<Comp>/_.js`)

- Abans de començar a desenvolupar, llegiu les [Normes de codi JS](../../../skill/js.md) (funcions pures sense `class`, funcions de fletxa, declaracions `const` agrupades, variables de llista que acaben en `_li` i comentaris en anglès).
- Importeu unificadament les primitives per als nodes, les consultes i la neteja des de [dom](../../../ui/dom/) (`../dom/_.js`):
  - Contenidors i etiquetes: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacions i consultes: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Esdeveniments i desmuntatge: `$on`, `$esc`, `$root`, `$un` (agrega diverses funcions de desmuntatge i garanteix una neteja idempotent), `$unPush` (només recull manipuladors de desmuntatge opcionals de tipus funció)
- Queda prohibit cridar directament `document.createElement`; per netejar o substituir subnodes d'una llista dinàmica, utilitzeu `$rm` o `$clear`, i no confieu en `.textContent = ''`, per garantir un comportament coherent tant al navegador com en entorns de prova sense interfície.
- Els components no poden fer directament peticions de negoci. Les interfícies necessàries es passen per posició a `init(load, submit)`; els retrocridors d'una mateixa funcionalitat opcional es passen tots junts per posició a `setXxx(a, b, c)`, per registrar-los i cancel·lar-los com un grup. La demostració proporciona dades locals, mentre que el lloc real injecta els seus propis retrocridors de petició. Per a un exemple complet, consulteu la [Guia de desenvolupament de components](../../../skill/webc.md).
- Els components que accepten llistes o etiquetes externes han de permetre carregadors de tipus `(lang) => ...` o oferir gestors d'actualització in situ com `init(title, item_li)`. L'estat independent s'actualitza mitjançant `setActive`, garantint que el canvi d'idioma produeixi una sincronització sense refrescar i conservi l'estat d'interacció de l'usuari (vegeu [Especificacions d'internacionalització i documentació](./i18n.md)).
- Les dependències entre components s'importen directament mitjançant camins relatius (per exemple, `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) i `webc add` resoldran automàticament les dependències transitives.

## 4. Escriure els estils i les icones (`ui/<Comp>/_.styl`)

- Seguiu les [Especificacions d'estils i disseny integrat](./styl.md), prioritzeu la reutilització dels tokens de variables `Lg` i de les classes `Btn`/`Badge`, i no feu servir `@import` entre components.

## 5. Escriure la demostració independent i la documentació

- Les normes de demostració es troben a la [Guia de demostració i depuració](./demo.md), i les normes per a les entrades i el README, a les [Especificacions d'internacionalització i documentació](./i18n.md).

## 6. Proves i acceptació visual

1. Afegiu proves unitàries del nou component a [ui.component.test.js](../../../test/ui.component.test.js). Quan s'afegeixin o s'eliminin fitxers al directori `ui/` o canviïn les dependències entre components, actualitzeu també [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) i [cli.test.js](../../../test/cli.test.js).
2. Executeu `bun test` per verificar el comportament del component, la construcció en dues etapes (`dl` -> `pub`), la instal·lació de dependències amb `add` i la construcció del lloc de demostració.
3. Executeu `bun dev <Comp>` i `bun dev`, i obriu `http://127.0.0.1:3000` al navegador per comprovar les versions d'escriptori (`1280x800`) i mòbil (`390x844`).

## 7. Revisió i traducció multilingüe

- Reviseu el codi duplicat i els conflictes de noms de classes d'acord amb les [Normes de codi JS](../../../skill/js.md) i les [Especificacions d'estils i disseny integrat](./styl.md).
- Un cop confirmada la versió definitiva de la documentació i les entrades en xinès, executeu `bun run tran` per generar simultàniament les versions en les altres llengües.
