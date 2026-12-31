# Normoj pri stilo kaj senjunta dezajno

Surbaze de la dezajnaj tokenoj de [Lg](../../../ui/Lg/), la senjunta kanvaso de [Bg](../../../ui/Bg/) kaj la butona sistemo de [Btn](../../../ui/Btn/), konservu la stilon simpla kaj reuzebla, sen denove mane skribi gradientojn kaj dimensiojn.

## 1. Reuzo de bazaj stilaj komponantoj kaj variablo-tokenoj

- Por koloroj, gradientoj kaj aranĝaj parametroj uzataj plurfoje, antaŭe utiligu la kernajn variablojn koncize difinitajn de `Lg` en `:root` (kun rezervaj defaŭltaj valoroj por ebligi sendependan antaŭrigardon de unuopa komponanto); lokajn vidajn valorojn uzatajn nur de unuopa komponanto rekte skribu en la `_.styl` de tiu komponanto:
  - Koloraj niveloj: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Emfazoj kaj stato-indikoj: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Surfacoj kaj titoloj: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Aranĝa ritmo: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Butonaj stiloj estu unuigite per `import '../Btn/_.js'` en JS kaj reuzu la klasnomojn; malpermesite estas reskribi butonajn dimensiojn kaj fonojn en komercaj komponantoj aŭ `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: ordinaraj, ĉefkoloraj kaj avertaj butonoj
  - `.BtnC`: rondaj flottantaj ilbutonoj de `44x44px` (komune uzataj de `Back`, `I18nBtn` kaj `SearchBtn`)
  - `.BtnIco`: enliniaj ikonbutonoj de `32x32px` (aŭtomate havas `flex-shrink: 0` por malhelpi kunpremiĝon kaj linioŝanĝon)
- Por testaj fonoj de paĝoj aŭ unuopaj komponantoj, unuforme re uzu per JS `import '../Bg/_.js'` la senjutan silk-mildan lumkanvason; ne kopiu kaj algluu gradientajn fonojn.

## 2. Skopado kaj klasnomoj kontraŭ konfliktoj

- Skribu ĉiujn stilojn sub la radika klasnomo de la respektiva komponanto (ekz. `.Card`, `.Tab`, `.Box`).
- Strengue malpermesite estas doni al internaj subelementoj de komponanto la saman nomon kiel radika klasnomo de alia komponanto, por eviti interkonflikton de stiloj kiam komponantoj estas kombinitaj kaj enmetitaj:
  - La enhava kuvo de la pop-upo de `Box` uzu `.BoxCard`, ne la saman nomon kiel `.Card` de la komponanto `Card`
  - La flikaĵaro de `Tab` uzu `.TabNav`, ne la saman nomon kiel `.Nav` de la komponanto `Nav` (por eviti heredi `pointer-events: none`)
  - La demonstraciaj eroj de `Scroll` uzu `.Item`, ne la saman nomon kiel `.Card`
- Malpermesite estas uzi `@import` inter komponantoj en `_.styl` aŭ `demo/_.styl`; dependaj stiloj estu unuforme enportitaj aŭtomate per JS `import '../Other/_.js'`.

## 3. Detaloj de senjunta likva-vitra dezajno

- Forigu nestadon de grandaj blankaj skatoloj: aranĝu la enhavon rekte sur la fluiga kanvaso de `Bg`, evitante pezajn blankajn panelojn kaj plenlarĝajn blankajn suprabarojn.
- Por falmenuoj, utiligu la customizitan frostitvitro-ŝvelon `.SelMenu` de [Select](../../../ui/Select/), evitante, ke la natura nigra kadro de la retumila `<select>`-menuo elŝutu rekte kaj difektu la etoson.
- Poŝtelefonaj kaj alĝustigaj detaloj:
  - La listo-kuvo `.CardLi` kaj la supra eniga kampo `.SearchHead` en la serĉa pop-upo devas resti perfekte alĝustigitaj laŭ la maldekstraj kaj dekstraj flankaj linioj
  - Poŝtelefona serĉa pop-upo alĝustiĝu supre por eviti la molan klavaron; la tipogrando de la eniga kampo ne estu malpli granda ol `16px`, por malhelpi aŭtomatan pligrandigon de iOS
  - En malvastaj ekranoj, la grato aŭtomate kunpremiĝu al unu kolumno, certigante ke `scrollWidth <= innerWidth` de la paĝo

## 4. Postuloj pri la verkado de Stylus, tiparoj kaj rimedoj

- Malpermesite estas difini `font-family` en la `.styl`-dosieroj de ordinaraj komponantoj kaj `demo/`; la tutsiteja ŝanĝebla reta tiparo estas unue enmetita per la kampo `css:` de [site.nt](../../../site/site.nt) (defaŭlte ŝarĝante la sen-serifan tipon `t` kaj la egallarĝan tipon `c` el la tiparpako `18s`), kaj [Bg](../../../ui/Bg/) unue difinas per `@layer base` la tutmondan tiparon, la tiparan heredadon por formularaj regiloj kaj la egallarĝan utilan klason `.Mono` (por egallarĝa prezento aŭ enigo, aldonu la klason `Mono` aŭ uzu `<code>`/`<pre>`).
- Skribu standardajn CSS-proprietojn, ne mane skribu `-webkit-`-prefikson; por longecaj unuoj en stiloj ĉiam uzu `px` (malpermesu `rem`, `em`, `pt`, `cm` kaj aliajn unuojn, escepte procenton `%` kaj vidajn limigojn `dvh`/`vw`); pikselajn dimensiojn elektu kiel entierojn; `bun i` aŭtomate instalos git-krukon `pre-commit`, kiu ĉe komitado aŭtomate kontrolas ŝanĝitajn `.styl`/`.css`-dosierojn kaj atentigas pri malpermesitaj unuoj.
- Stylus rajtas uzi nur bazajn indentojn kaj variablojn; malpermesite estas uzi proprajn funkciojn aŭ kompleksajn miksaĵojn.
- La ĝeneralaj sendifaj sagoj, kontrolmarkoj kaj rondaj forigaj ikonoj estas provizataj de `Lg` kaj respektive uzas `var(--ico-chevron)`, `var(--ico-check)` kaj `var(--ico-clear)`. Ĝustigu direkton, grandecon kaj koloron per CSS. La sagoj defaŭte montras dekstren; la butonoj por reveni kaj antaŭeniri devas adaptiĝi al dekstren-maldekstra tekstaro.
- Metu statikajn ikonojn en `ui/<Comp>/svg/` kaj demonstrajn ikonojn en `demo/svg/`. Stiloj referencu la dosierojn per `url('./svg/name.svg')`: por koloraj ikonoj uzu `background-image`, kaj por ikonoj kies koloro ŝanĝiĝas laŭ la teksto uzu `mask-image` kaj `background-color currentColor`. JS nur ŝanĝu klasnomojn aŭ dinamajn geometriajn parametrojn.

## 5. Kompresado kaj distribuo de SVG

- Ruligante `bun i` en ĉi tiu deponejo, oni aŭtomate instalas la krukon `pre-commit`. Ĉe komitado, SVGO komprime nur la stokitajn SVG-dosierojn, konservante elementajn ID-ojn kaj apartajn vojojn. Se la sama dosiero enhavas ankaŭ ne-stokitajn ŝanĝojn, la kruko ĝisdatigu nur la stokejon. SVGO ne estu rultata dum disvolvado, konstruado aŭ retumila funkciado.
- Referencu SVG-dosierojn rekte, sen mane skribi Base64 aŭ fari eskapadon. La konstruilo enliniigu la grafikaĵojn kiel tekstajn Data-URL-ojn, eskapante `#` en koloroj, `%` en grandecoj kaj aliajn signojn, sed konservante la `#id` post la dosiernomo.
- `webc dl` konservas la SVG-dosierojn kaj relativajn vojojn. `webc pub` enliniigas grafikaĵojn apartajn al unuopa komponanto en la stilojn de tiu komponanto. Se pluraj komponantoj referencas la saman grafikaĵon, oni generu komunan `svg/<hash>.js`, kiun la koncernaj komponantoj importas.
- En reta retejo, SVG-oj ne superantaj 4 KiB estas defaŭlte enliniigitaj, dum pli grandaj grafikaĵoj estas eldonitaj aparte. Ripetataj enliniigitaj grafikaĵoj estas reakuzataj per CSS-variabloj. En senreta aplikaĵo, la grafikaĵoj estas pakitaj en `app.js`.
