# Trosi diagramau llif Mermaid i SVG

Yng nghymhwyg arddangos, newidiwch gamau cyleistro, ailgeisio mewn methiant a grwpiau gwasanaeth; golygwch y cod ffynhonnell i'w rhagolwg. Mae pob enghraifft yn cadw newidiadau ar wahân; mae clicio 「Adfer Enghraifft」yn ailosod yr enghraifft gyfredol yn unig.

Gall y porwr a'r gweinydd gynhyrchu diagramau llif yn uniongyrchol, heb angen mynediad at elfennau'r dudalen. Dim ond pan fydd y gydran Markdown `Md` yn dod ar draws bloc cod `mermaid` y caiff y rhaglennydd arddangos ei lwytho.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Haen fynediad"]
    direction LR
    A["Porth<br>9000"] --> B["Gwasanaeth"]
  end
  B ==>|Ysgrifennu| C[("Storfa")]`)
```

- Mae `mermaid(src)` yn dychwelyn dirnodyn SVG yn gydamserol. Os nad yw'r math o ddiagram yn cael ei gefnogi neu os nad oes nodau, mae'n dychwelyn dirnodyn gwag, ac mae `Md` yn cadw'r bloc cod gwreiddiol.
- Mae `isFlowchart(src)` yn gwirio dim ond datganiadau `flowchart` neu `graph`; pan gaiff ei olrhain ar wahân, nid yw'n llwytho'r cod lluniadu na'r cod darlunio.
- Os oes angen darllen cyfesurynnau'r nodau, gellir galw `parseFlow(src)`, `layoutGraph(parsed)` a `renderSvg(layout)` yn olynol. Os yw'r dadansoddiad yn methu, mae `parseFlow` yn dychwelyd `null`.

## Lluniadu

- Cefnogir `TD`, `TB`, `BT`, `LR` a `RL`. Gellir bennu cyfeiriad grwpiau nythol ar wahân gan ddefnyddio `direction`.
- Mae teitl y grŵp uwchben y ffin, gyda'r llinell fer ar y chwith yn aliniad â'r ffin. Mae cysylltiadau trwy haenau'n pasio o gwmpas y tu allan i'r haen ganol. Ar sgriniau cul, gellir sgrolio'n llorweddol o fewn diagram `Md`.
- Gellir hepgor gofodau ar y ddwy ochr i gysylltiad, er enghraifft `A-->B`. Defnyddiwch `A & B --> C` i uno camau, a `A -.->|重试| A` i lunio cylch hunan.
- Gall nod defnyddio `<br>`, `\n`, neu liniau o fewn dybllion i adnewid llinellau. Mae'r llinell gyntaf yn arddangos yr enw, a'r llinellau nesaf yn dangos y disgrifiad mewn maint ffont llai.
- Mae'n cefnogi nodau petryal, petryal â chorneli crwn, capsel, silindr, rhombws, cylch a is-llif, yn ogystal â llinellau solet, llinellau torri, llinellau trwchus a saethau dwyochrog.

Gellir ysgrifennod nod fel `A@{ shape: cyl, label: "数据库" }` hefyd. Arddangosir labeli siapiau heb eu cefnogi mewn cangren. Gall cysylltiadau gael rhifau; nid yw animau na llinellau personol yn cael eu trin eto.

## Estyniadau a Gwirio

- Ar ddechrau ychwanegu siniaeth nod, cofrestrir y terfynwyr dechrau a gorffen ac enwau siap yn y dabl siap mewn `node.js`. Rhowch derfynwyr dechrau hirach cyn rhai byr, er enghraifft cyfateb `[[` cyn `[`.
- Mae `scan.js` yn gyfrifol am leoli terfynau datganiadau, priodweddau a labeli. Cadwir bynciau, coloni a liniau o fewn dybllion; gellir nythu cromfachau mewn gwerthoedd priodwedd. Dilysir arddyliau yn annibynnol gan `style.js` o hyd.
- Mae `rank.js` yn defnyddio stac esboniol i deithio trwy nody, yn tynnu mynnau'n ôl a mynnau dychrynol pan fydd yn cyfrifo lefelau yn unig. Mae `route.js` yn rhannu portiau yn ôl cysylltiadau gwreiddiol; mae cromliniau'n cael eu cymhwyso dim ond pan fo labeli cysylltiad yn y ddelwedd.
- Ar ôl newid y siniaeth neu'r trefniant, gweithredwch `bun test test/mermaid.test.js test/dist.test.js` i wirio strwythur y ddelwedd, cyfesurnau a maint mewnlif wrth ei ofn. Defnyddiwch arddangos y dudalen i adolygu camau, cylchoedd hunan a grwpiau.

## Palet lliwiau

Mae'r grwpiau allanol a labeli'r cysylltiadau'n drylwyr, mae grwpiau nythog yn llwyd golau, ac mae gan y nodau gefndir gwyn. Mae'r cysylltiadau'n torri wrth ffiniau'r labeli i osgoi mynd trwy destun. Nid oes cysgodion yn ddiofyn.

- Mae `--mmd-border` yn rheoli ffiniau'r grwpiau a'r nodau yn unedig.
- Mae `--mmd-accent` yn rheoli llinellau byrion y teitl, llinellau trwchus a'u labeli, gan ddefnyddio prif liw'r safle `--c-main` yn ddiofyn. Mae `--mmd-line` yn rheoli cysylltiadau arferol.
- Mae `--mmd-fg` a `--mmd-sub` yn rheoli'r prif destun a'r testun disgrifiadol yn y drefn honno. Mae labeli cysylltiadau'n defnyddio print hanner trwchus, mae'r ffiniau'n cyd-fynd â lliw'r testun, a gosodir lled y llinell yn ôl trwch stroc y testun. Mae labeli llinellau trwchus yn defnyddio'r prif liw, tra bod labeli arferol yn defnyddio lliw'r testun disgrifiadol.
- `--mmd-group` yn rheoli lliw cefndir grwpiau nythol, `--mmd-card` yn rheoli lliw cefndir nodau. Gall `--mmd-node` drosysgrifennu lliw cefndir y nodau.
- Yn y diagram, mae lliwio nodau a bennir gan `style` neu `classDef` yn cael blaenoriaeth dros y dull diofyn.
