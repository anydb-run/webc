# Guia per escriure i depurar demostracions

Cada component inclou una previsualització independent sota `ui/<Comp>/demo/`, sense cap dependència de la cadena prèvia del backend i amb adaptació multilingüe, per facilitar la depuració independent i la validació automatitzada al navegador.

## 1. Normativa d'escriptura de demostracions (`ui/<Comp>/demo/`)

- El fitxer d'entrada `demo/_.js` exporta una funció pura `(dom) => unmount`; en desmuntar, utilitzeu `$unRoot(wrap, [...])` per netejar el component, les subscripcions a `i18n` i els nodes del DOM.
- El text de la demostració s'escriu a `demo/i18n/zh/_.nt` i s'actualitza in situ mitjançant `$i18n` (queda prohibit codificar cadenes en llengües naturals, i tampoc es permet reutilitzar el fitxer `_.nt` del propi component quan no existeix el directori `demo/i18n/`).
- Per a la disposició de contenidors generals, es prioritza reutilitzar [ui/_demo](../../../ui/_demo/_.js) (com ara `DemoRow`, `DemoCol` i `DemoMsg`); l'estil propi de la demostració del component s'escriu a `demo/_.styl`, i queda prohibit afegir al fitxer `_.styl` del component mateix espais, fons o marcs destinats exclusivament a la presentació.
- Queda prohibit escriure `@import '../_.styl'` a `demo/_.styl` ni fer `@import` entre components; el component a demostrar i els seus dependents s'han d'importar mitjançant `import` de JavaScript.
- Utilitzeu dades simulades per mostrar els estats principals i les interaccions típiques, evitant elements repetitius o redundants:
  - No repetiu a la demostració el nom del component, introduccions llargues ni botons de canvi d'idioma «xinès / anglès»
  - La barra superior del lloc de demostració ja integra [I18n](../../../ui/I18n/); quan depureu un sol component amb `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) muntarà automàticament un selector global d'idioma a la cantonada superior dreta
  - Els components de finestres modals (com ara [Box](../../../ui/Box/)) s'activen en fer clic en un botó; no s'han d'obrir automàticament en muntar-se ni tapar tota la pàgina

## 2. Comandes de depuració local

- Inicieu la previsualització del lloc de demostració de tota la biblioteca (quan s'afegeixin o modifiquin components o entrades a `ui/`, es reconstruirà automàticament l'índex i es farà una actualització en calent):

```sh
bun dev
```

- Inicieu la previsualització aïllada d'un sol component (compatible amb HMR i actualització en calent de les entrades):

```sh
bun dev Copy
```

- Accediu sempre al navegador mitjançant `http://127.0.0.1:3000` (utilitzeu `127.0.0.1` i no `localhost`).

## 3. Llista de comprovació per a la validació amb navegador

- Comproveu que la consola i les sol·licituds de xarxa no mostrin errors 4xx/5xx ni excepcions de guions.
- Assegureu-vos que no hi hagi cap barra de desplaçament horitzontal ni desbordament, tant en escriptori (`1280x800`) com en mòbil (`390x844`).
- En canviar d'idioma (per exemple, xinès / anglès / japonès / àrab RTL), el títol de la demostració, els botons i els textos d'estat s'han d'actualitzar in situ i de manera sincronitzada.
- Les pestanyes, els menús desplegables, l'obertura de finestres emergents, el tancament amb Esc o mitjançant la superposició, la retroalimentació de còpia, el filtratge per cerca i la navegació amb el teclat s'han d'activar correctament.
- Les llistes de targetes, els camps d'entrada, els blocs de codi i els botons amb icones han d'estar alineats, sense text amuntegat ni retorns de línia no desitjats.
