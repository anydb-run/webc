# Konverti Mermaid-fluodiagramon al SVG

En la demonstra areo ŝanĝu la branĉon de la kaŝmemoro, la repruvon de malsukceso kaj la grupigon de servoj; redaktante la fontkodon vi povas antaŭrigardi. Ĉiu ekzemplo individuas konservas siajn modifojn; alklakante «Restarigi ekzemplon» oni nur restarigas la nunan ekzemplon.

Kaj la retumilo kaj la servilo povas rekte generi fluodiagramon, sen aliri paĝajn elementojn. La Markdown-komponanto `Md` ŝarĝas la rendililon nur kiam ĝi renkontas Mermaid-kodblokojn.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Alira tavolo"]
    direction LR
    A["Pordego<br>9000"] --> B["Servo"]
  end
  B ==>|skribi| C[("Stokejo")]`)
```

- `mermaid(src)` sinkrone returnas SVG-ĉenon. Se la diagramtipo ne estas subtenata aŭ mankas nodoj, ĝi returnas malplenan ĉenon, kaj `Md` konservas la originalan kodblokon.
- `isFlowchart(src)` nur kontrolas la deklarojn `flowchart` aŭ `graph`; kiam ili estas enmetitaj aparte, ĝi ne ŝarĝas la aranĝan kaj desegnan kodon.
- Se necesas legi la koordinatojn de la nodoj, oni povas sinsekve voki `parseFlow(src)`, `layoutGraph(parsed)` kaj `renderSvg(layout)`. Se la parsado malsukcesas, `parseFlow` returnas `null`.

## Aranĝo

- Subtenataj direktoj estas `TD`, `TB`, `BT`, `LR` kaj `RL`. Por nestitaj grupoj oni povas aparte specifi la direkton per `direction`.
- La titolo de grupo troviĝas super la rando, kaj la maldekstra mallonga streko estas alineita kun la rando. Ligiloj trans tavoloj ĉirkaŭiras la eksteran flankon de la meza tavolo. Sur mallarĝaj ekranoj oni povas horizontale ruliĝi ene de la diagramo de `Md`.
- Ĉirkaŭ la konektilo spacoj povas esti preterlasitaj, ekz. `A-->B`. Per `A & B --> C` oni kunigas branĉojn; per `A -.->|Reprovo| A` oni desegas memciklon.
- En nodo oni povas dividi liniojn per `<br>`, `\n` aŭ laŭlitaj novliniaj signoj inter kotoj. La unua linio montras la nomon; la sekvaj linioj montras klarigojn per pli malgranda tiparo.
- Subtenataj estas rektanguloj, rektanguloj kun rondigitaj anguloj, kapsuloj, cilindroj, romboj, cirkloj kaj subprocezoj, kaj ankaŭ solidaj, strekaj, dikaj kaj ambaŭdirektaj sagoj.

Nodo ankaŭ povas esti skribita kiel `A@{ shape: cyl, label: "数据库" }`. Formoj ne subtenataj montras la etikedon per rektangulo. Konektiloj povas havi numeron; animacioj kaj propraj kurboj estas provizore ne traktataj.

## Etendoj kaj kontrolado

- Kiam oni aldonas nodan sintakson, registru la komencajn kaj finajn signojn kaj la formnomon en la formotabelo de `node.js`. Longajn komencajn signojn metu antaŭ mallongajn; ekzemple unue kongruu `[[`, poste `[`.
- `scan.js` respondecas pri lokalizado de la limoj de instrukcioj, atributoj kaj etikedoj. Komatoj, poento-komatoj kaj novliniaj signoj inter kotoj estas konservataj; krampoj en atributvaloroj povas esti nestigitaj. La stilo ankoraŭ estas aparte kontrolata per `style.js`.
- `rank.js` per eksplicita stako iras tra la nodoj kaj nur dum la kalkulado de niveloj forigas reirkonektilojn kaj duoblojn de konektiloj. `route.js` asignas havenojn laŭ la originalaj konektiloj; kurbojn specimenumas nur kiam en la diagramo estas konektilaj etikedoj.
- Post modifoj de la sintakso aŭ la aranĝo, rulu `bun test test/mermaid.test.js test/dist.test.js` por kontroli la diagramstrukturon, la koordinatojn kaj la volumon de laŭbezone enkondukitaj moduloj. Per la paĝa demonstraĵo reviziu branĉojn, memciklojn kaj grupojn.

## Koloraro

La plej ekstera grupo kaj la etikedoj de la ligiloj estas travideblaj, nestitaj grupoj estas helgrizaj, kaj nodoj havas blankan fonon. La ligiloj estas interrompitaj ĉe la randoj de la etikedoj, por eviti trapasi la tekston. Ombroj ne estas uzataj defaŭlte.

- `--mmd-border` unuece regas la randojn de grupoj kaj nodoj.
- `--mmd-accent` regas la mallongajn strekojn de titoloj, la dikajn liniojn kaj iliajn etikedojn; defaŭlte ĝi uzas la ĉefan koloron de la retejo `--c-main`. `--mmd-line` regas ordinarajn ligilojn.
- `--mmd-fg` kaj `--mmd-sub` regas respektive la ĉefan tekston kaj la klarigan tekston. Etikedoj de ligiloj uzas duondikan tiparon; iliaj randoj havas la saman koloron kiel la teksto, kaj la linidikeco estas agordita laŭ la diko de la tekstaj strekoj. Etikedoj de dikaj linioj uzas la ĉefan koloron, dum ordinaraj etikedoj uzas la koloron de la klariga teksto.
- `--mmd-group` regas la fonkoloron de nestitaj grupoj, kaj `--mmd-card` regas la fonkoloron de nodoj. `--mmd-node` povas superregi la fonkoloron de nodoj.
- La koloraro de nodoj specifita per `style` aŭ `classDef` en la diagramo havas antaŭecon super la defaŭlta stilo.
