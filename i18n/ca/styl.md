# Normativa d'estil i disseny sense costures

Basat en [Lg](../../ui/Lg/) per als tokens de disseny, [Bg](../../ui/Bg/) per al llenç sense costures i [Btn](../../ui/Btn/) per al sistema de botons, mantenint un estil senzill i reutilitzable, sense tornar a escriure manualment degradats ni dimensions.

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
- Per als menús desplegables, utilitzeu el sobre personalitzat d'efecte vidre esmerilat `.SelMenu` de [Select](../../ui/Select/), per evitar que el menú negre natiu del navegador `<select>` aparegui directament i perjudiqui la qualitat visual.
- Detalls per a mòbil i alineació:
  - El contenidor de llista `.CardLi` i el camp d'entrada superior `.SearchHead` del finestre emergent de cerca han d'alinear perfectament els marges esquerre i dret
  - En mòbil, el finestre emergent de cerca s'ha d'alinear a la part superior per evitar el teclat virtual, i la mida de la tipografia del camp d'entrada no ha de ser inferior a `16px` per impedir que iOS l'ampliï automàticament
  - En pantalles estretes, la graella s'ha de reduir automàticament a una sola columna per garantir que `scrollWidth <= innerWidth`

## 4. Requisits per a l'escriptura amb Stylus, tipografies i recursos

- Queda prohibit establir `font-family` en fitxers `.styl` de components ordinaris o de `demo/`; la tipografia variable en línia de tot el lloc s'injecta de manera unificada mitjançant el camp `css:` de [site.nt](../../site/site.nt) (per defecte, carrega les tipografies sense serifa `t` i monoespaçades `c` del paquet `18s`). [Bg](../../ui/Bg/) estableix de manera unificada, mitjançant `@layer base`, la tipografia global, la herència tipogràfica dels controls de formulari i la classe d'utilitat monoespaçada `.Mono` (per mostrar o introduir text monoespaçat, afegiu uniformement la classe `Mono` o utilitzeu `<code>`/`<pre>`).
- Escriviu propietats CSS estàndard sense afegir manualment el prefix `-webkit-`; les dimensions en píxels han de ser preferiblement nombres enters en `px`.
- Stylus només ha d'utilitzar la indentació bàsica i les variables; queden prohibides les funcions personalitzades o els mixins complexos.
- Les icones dels components s'han de col·locar a `ui/<Comp>/svg/` i referenciar mitjançant la ruta relativa `./svg/xxx.svg` a `_.styl`; `webc dl` i `webc pub` les escanejaran automàticament, les incorporaran en línia o les extreuran i desduplicaran.
