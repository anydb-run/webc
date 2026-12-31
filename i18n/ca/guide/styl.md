# Normativa d'estil i disseny sense costures

Basat en [Lg](../../../ui/Lg/) per als tokens de disseny, [Bg](../../../ui/Bg/) per al llenç sense costures i [Btn](../../../ui/Btn/) per al sistema de botons, mantenint un estil senzill i reutilitzable, sense tornar a escriure manualment degradats ni dimensions.

## 1. Reutilització de components d'estil bàsics i tokens de variables

- Per als colors, degradats i paràmetres de disseny reutilitzats en diversos llocs, prioritzeu les variables essencials definides de manera concisa a `:root` mitjançant `Lg` (amb valors predeterminats de seguretat per permetre la previsualització independent de cada component); els valors visuals locals que només utilitza un component s'escriuen directament dins del fitxer `_.styl` del component:
  - Jerarquia de colors: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Èmfasi i retroalimentació: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Superfícies i títols: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritme de disseny: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Unifiqueu els estils dels botons mitjançant `import '../Btn/_.js'` a JS i reutilitzeu els noms de classe; queda prohibit redefinir les dimensions i el fons dels botons en components de negoci o a `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: botons normal, principal i d'advertència
  - `.BtnC`: botó flotant circular d'eines de `44x44px` (compartit per `Back`, `I18nBtn` i `SearchBtn`)
  - `.BtnIco`: botó d'icona en línia de `32x32px` (aplica automàticament `flex-shrink: 0` per evitar que es comprimeixi i passi a la línia següent)
- Per al fons de depuració de pàgines o components individuals, utilitzeu uniformement el llenç fluid de seda i llum suau mitjançant `import '../Bg/_.js'` a JS; queda prohibit copiar i enganxar fons degradats.

## 2. Àmbit i prevenció de conflictes entre noms de classe

- Tots els estils s'han d'escriure sota el nom de classe arrel del propi component (per exemple, `.Card`, `.Tab` o `.Box`).
- Queda estrictament prohibit que els noms de classe dels elements interns d'un component coincideixin amb els noms de classe arrel d'altres components, per evitar interferències d'estil quan es combinin i s'incrustin:
  - El contenidor del contingut del finestre emergent de `Box` utilitza `.BoxCard`, de manera que no coincideixi amb `.Card` del component `Card`
  - La barra de pestanyes de `Tab` utilitza `.TabNav`, de manera que no coincideixi amb `.Nav` del component `Nav` (per evitar heretar `pointer-events: none`)
  - Les entrades de demostració de `Scroll` utilitzen `.Item`, de manera que no coincideixin amb `.Card`
- Queda prohibit fer `@import` entre components a `_.styl` o `demo/_.styl`; els estils dependents s'han d'incorporar automàticament mitjançant `import '../Other/_.js'` a JS.

## 3. Detalls del disseny de vidre líquid sense costures

- Elimineu la nidificació de grans caixes blanques: el contingut s'ha de maquetar directament sobre el llenç fluid de `Bg`, evitant panells grans amb fons blanc i barres superiors blanques que travessen tota l'amplada.
- Per als menús desplegables, utilitzeu el sobre personalitzat d'efecte vidre esmerilat `.SelMenu` de [Select](../../../ui/Select/), per evitar que el menú negre natiu del navegador `<select>` aparegui directament i perjudiqui la qualitat visual.
- Detalls per a mòbil i alineació:
  - El contenidor de llista `.CardLi` i el camp d'entrada superior `.SearchHead` del finestre emergent de cerca han d'alinear perfectament els marges esquerre i dret
  - En mòbil, el finestre emergent de cerca s'ha d'alinear a la part superior per evitar el teclat virtual, i la mida de la tipografia del camp d'entrada no ha de ser inferior a `16px` per impedir que iOS l'ampliï automàticament
  - En pantalles estretes, la graella s'ha de reduir automàticament a una sola columna per garantir que `scrollWidth <= innerWidth`

## 4. Requisits per a l'escriptura amb Stylus, tipografies i recursos

- Queda prohibit establir `font-family` en fitxers `.styl` de components ordinaris o de `demo/`; la tipografia variable en línia de tot el lloc s'injecta de manera unificada mitjançant el camp `css:` de [site.nt](../../../site/site.nt) (per defecte, carrega les tipografies sense serifa `t` i monoespaçades `c` del paquet `18s`). [Bg](../../../ui/Bg/) estableix de manera unificada, mitjançant `@layer base`, la tipografia global, la herència tipogràfica dels controls de formulari i la classe d'utilitat monoespaçada `.Mono` (per mostrar o introduir text monoespaçat, afegiu uniformement la classe `Mono` o utilitzeu `<code>`/`<pre>`).
- Escriviu propietats CSS estàndard, sense afegir manualment el prefix `-webkit-`; utilitzeu `px` com a unitat de longitud per a tots els estils (s'interdiu l'ús d'unitats com `rem`, `em`, `pt`, `cm`, excepte el percentatge `%` i les restriccions de viewport `dvh`/`vw`); les dimensions en píxels han de ser enteres sempre que sigui possible; `bun i` instal·la automàticament el ganxo git `pre-commit`, que comprova automàticament els fitxers `.styl`/`.css` modificats en el moment del commís i avisa de les unitats en infracció.
- Stylus només ha d'utilitzar la indentació bàsica i les variables; queden prohibides les funcions personalitzades o els mixins complexos.
- Les icones de fletxa de corbat, de marc de verificació i de supressió circular es proporcionen a través de `Lg`, en utilitzar `var(--ico-chevron)`, `var(--ico-check)` i `var(--ico-clear)` respectivament. Ajusteu la direcció, la mida i el color amb CSS. La fletxa apunta per defecte cap a la dreta; els botons de retrocés i d'avanç han d'adaptar-se a la composició de dreta a esquerra.
- Col·loqueu les icones estàtiques a `ui/<Comp>/svg/` i les icones pròpies de la demostració a `demo/svg/`. Els estils fan referència als fitxers mitjançant `url('./svg/name.svg')`; utilitzeu `background-image` per a les icones de colors i `mask-image` amb `background-color currentColor` per a les icones que canvien de color amb el text. JS només canvia noms de classes o paràmetres geomètrics dinàmics.

## 5. Compressió i distribució de SVG

- Executar `bun i` en aquest repositori instal·la automàticament el ganxo `pre-commit`. En fer el commís, SVGO només comprimeix els SVG indexats, conservant els ID d'elements i les camins independents. Si el mateix fitxer té modificacions no indexades, el ganxo només actualitza l'índex. SVGO no s'executa ni en desenvolupament, ni en construcció, ni en temps d'execució al navegador.
- Referiu els fitxers SVG directament, sense necessitat d'escriure Base64 o fer-los escapar a mà. L'eina de construcció codifica les formes en línia com a Data URL de text, escapant caràcters com `#` als colors, `%` a les dimensions, etc., i conservant el `#id` després del nom del fitxer.
- `webc dl` conserva els fitxers SVG i les camins relatives. `webc pub` incorpora en línia a l'estil del component les formes que només utilitza un sol component. Quan diversos components referencen la mateixa forma, es genera un `svg/<hash>.js` compartit, que els components afectats importen.
- Les aplicacions web incorporen en línia per defecte els SVG de fins a 4 KiB; les formes més grans s'exporten de manera independent. Les formes en línia duplicades es reutilitzen mitjançant variables CSS. La versió offline empaqueta les formes a `app.js`.
