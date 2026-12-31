# Skakel Mermaid-stroomdiagramme na SVG om

Skakel in die demogebied tussen cache-takke, herprobeer na mislukking en diensgroepe, en redigeer die bronkode om 'n voorskou te sien. Elke voorbeeld bewaar sy wysigings apart; klik «Voorbeeld herstel» om slegs die huidige voorbeeld terug te stel.

Sowel blaaier as bediener kan stroomdiagramme direk genereer sonder om bladsyelemente te benader. Die Markdown-komponent `Md` laai die weergaweer slegs wanneer dit op 'n `mermaid`-kodeblok stuit.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Toegangslaag"]
    direction LR
    A["Poortaal<br>9000"] --> B["Diens"]
  end
  B ==>|Skrif| C[("Stoor")]`)
```

- `mermaid(src)` gee die SVG-string sinchronies terug. As die diagramtipe nie ondersteun word nie of daar geen nodusse is nie, gee dit 'n leë string terug en behou `Md` die oorspronklike kodeblok.
- `isFlowchart(src)` kontroleer slegs of `flowchart` of `graph` verklaar is; wanneer dit afsonderlik ingevoer word, laai dit nie die uitleg- en tekenkode nie.
- As u nodusse se koördinate wil lees, kan u `parseFlow(src)`, `layoutGraph(parsed)` en `renderSvg(layout)` een ná die ander aanroep. As ontleding misluk, gee `parseFlow` `null` terug.

## Uitleg

- Ondersteun `TD`, `TB`, `BT`, `LR` en `RL`. Vir geneste groepe kan `direction` afsonderlik gebruik word om die rigting aan te dui.
- Groepkoppe verskyn bo die raamwerk, met die kort horisontale streep links belyn met die raamwerk. Oor-laag-verbindinge loop buite die middelste laag om. Op smal skerms kan die `Md`-diagram horisontaal gerol word.
- Spasiëring aan beide kante van 'n lyn kan weggelaat word, bv. `A-->B`. Gebruik `A & B --> C` om takke saam te voeg, en `A -.->|herprobeer| A` om 'n selflus te teken.
- Knooppe kan met `<br>`, `\n` of nuutereëltekens binne aanhalingstekens verdeel word. Die eerste reël vertoon die naam; verdere reëls vertoon beskrywings in 'n kleiner lettergrootte.
- Ondersteun reghoeke, afgeronde reghoeke, kapsules, silinders, ruitvorms, sirkels en subprosesnodusse, asook soliede lyne, stippellyne, dik lyne en dubbelrigtingpyle.

Knooppe kan ook geskryf word as `A@{ shape: cyl, label: "数据库" }`. Onondersteunde vorms vertoon die etiket as 'n reghoek. Lyne kan nommers hê; animasies en aangepaste kurwes word vir nou nie hanteer nie.

## Uitbreiding en verifikasie

- Wanneer knoopsintaks bygevoeg word, registreer die aan- en afsluiters en die vormnaam in die vormtabel in `node.js`. Plaas langer beginmarkers voor korter, bv. pas eers `[[` af voor `[`.
- `scan.js` bepaal die grense van stellings, eienskappe en etikette. Kommas, puntkommas en nuutereëls binne aanhalingstekens word behou; hakies in eienskapswaardes kan geneste wees. Styl word steeds deur `style.js` apart geverifieer.
- `rank.js` deurloop knooppunte met 'n eksplisiete stapel en verwyder slegs teruglyne en dubbellyne wanneer vlakke bereken word. `route.js` versprei hawens volgens die oorspronklike lyne; kurwes word slegs bemonster as die grafiek lyn-etikette bevat.
- Na sintaks- of uitleg-wysigings, voer `bun test test/mermaid.test.js test/dist.test.js` uit om grafiekstruktuur, koördinate en die grootte van op-aanvraag-invoer te kontroleer. Gebruik die bladjiedemonstrasie om takke, selflusse en groepe te hersien.

## Kleurskema

Die buitenste groep en verbindingsetikette is deursigtig; geneste groepe is liggrys en nodusse het 'n wit agtergrond. Verbindings word by die etiket se raamwerk onderbreek om te voorkom dat dit deur teks loop. Skaduwees word standaard nie gebruik nie.

- `--mmd-border` beheer die raamwerke van groepe en nodusse eenvormig.
- `--mmd-accent` beheer die kort strepe van koppe, dik lyne en hul etikette; dit gebruik standaard die webwerf se hoofkleur `--c-main`. `--mmd-line` beheer gewone verbindings.
- `--mmd-fg` en `--mmd-sub` beheer onderskeidelik die hoofteks en beskrywings teks. Verbindingsetikette gebruik halfvet; die raamwerk en teks het dieselfde kleur, en die lynwykte word volgens die dikte van die teksstreke ingestel. Etikette van dik lyne gebruik die hoofkleur, terwyl gewone etikette die beskrywingskleur gebruik.
- `--mmd-group` beheer die agtergrondkleur van geneste groepe, en `--mmd-card` beheer die agtergrondkleur van nodusse. `--mmd-node` kan die agtergrondkleur van nodusse oorskryf.
- Die noduskleure wat met `style` of `classDef` in die diagram aangedui word, het voorkeur bo die standaardstyl.
