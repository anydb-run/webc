# Mermaid-flowchart omzetten naar SVG

Schakel in het demogedeelte tussen cache-takken, herstelpogingen en servicegroepen; wijzig de broncode voor een directe preview. Elk voorbeeld bewaart wijzigingen afzonderlijk; klikken op 「Voorbeeld herstellen」zet alleen het huidige voorbeeld terug.

Zowel de browser als de server-side genereren direct flowcharts, zonder paginainstellingen te raadplegen. Het Markdown-component `Md` laadt de renderer alleen wanneer een `mermaid`-codeblok wordt aangetroffen.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Toegangslaag"]
    direction LR
    A["Gateway<br>9000"] --> B["Service"]
  end
  B ==>|Schrijven| C[("Opslag")]`)
```

- `mermaid(src)` retourneert synchroon een SVG-tekenreeks. Wanneer het charttype niet wordt ondersteund of er geen knooppunten zijn, wordt een lege tekenreeks geretourneerd; `Md` behoudt het oorspronkelijke codeblok.
- `isFlowchart(src)` controleert alleen de `flowchart`- of `graph`-declaratie; bij afzonderlijke import worden de layout- en tekencode niet geladen.
- Wanneer knooppuntcoördinaten moeten worden gelezen, kunnen `parseFlow(src)`, `layoutGraph(parsed)` en `renderSvg(layout)` achtereenvolgens worden aangeroepen. Bij een parsefout retourneert `parseFlow` `null`.

## Layout

- Ondersteund worden `TD`, `TB`, `BT`, `LR` en `RL`. Geneste groeperingen kunnen met `direction` een eigen richting specificeren.
- Groeptitels staan boven de rand; de korte lijn links is uitgelijnd met de rand. Lijnen die meerdere lagen overspannen, lopen buiten de middelste laag om. Op smalle schermen is horizontaal scrollen mogelijk binnen de `Md`-grafiek.
- Ruimte aan beide kanten van de verbinding kan weggelaten worden, bijv. `A-->B`. Gebruik `A & B --> C` om takken te combineren en `A -.->|poging| A` voor een zelflus.
- Knopen kunnen `<br>`, `\n` of een regeleinde binnen aanhalingstekens gebruiken voor meerrigige weergave. De eerste regel toont de naam; verdere regels tonen de beschrijving in een kleiner lettertype.
- Ondersteund worden rechthoeken, afgeronde rechthoeken, capsulevormen, cilinders, ruitjes, cirkels en subprocesknooppunten, evenals gestreepte, gestippelde, vette en dubbelzijdige pijlen.

Knopen kunnen ook als `A@{ shape: cyl, label: "数据库" }` worden geschreven. Niet-ondersteunde vormen tonen het label in een rechthoek. Verbindingen kunnen genummerd worden; animatie en eigen curves worden voorlopig niet ondersteund.

## Uitbreiden en verifiëren

- Bij het toevoegen van knoopsyntax registreer je de start- en eindtekens en de vormnaam in de vormtabel van `node.js`. Langere starttekens komen vóór kortere; bijv. eerst `[[` matchen en dan `[`.
- `scan.js` bepaalt de grenzen van statements, attributen en labels. Komma's, puntkomma's en regeleindes binnen aanhalingstekens worden behouden; haakjes in attribuutwaarden mogen genesteld worden. Stijl wordt nog steeds apart gevalideerd door `style.js`.
- `rank.js` doorloopt knopen met een expliciete stack en verwijdert alleen bij het bepalen van rangen terugkanten en dubbele kanten. `route.js` weist poorten toe op basis van de oorspronkelijke verbindingen; curve sampling gebeurt alleen als het diagram verbindingsetiketten bevat.
- Na wijziging van syntax of lay-out voer je `bun test test/mermaid.test.js test/dist.test.js` uit om de diagramstructuur, coördinaten en de bundelgrootte bij laden op vraag te controleren. Gebruik de demopagina om takken, zelflussen en groeperingen na te controleren.

## Kleurinstellingen

De buitenste groepering en lijnlabels zijn transparant, geneste groeperingen zijn lichtgrijs en knooppunten hebben een witte achtergrond. Lijnen breken af bij de labelranden om niet door tekst te lopen. Standaard worden geen schaduwen gebruikt.

- `--mmd-border` bepaalt uniform de randen van groeperingen en knooppunten.
- `--mmd-accent` bestuurt de titellijnen, vette lijnen en hun labels; de standaardwaarde volgt de hoofdkleur van de site, `--c-main`. `--mmd-line` bestuurt de gewone lijnen.
- `--mmd-fg` en `--mmd-sub` bepalen respectievelijk de primaire tekst en de omschrijvings tekst. Lijnlabels gebruiken halfvet; de randkleur komt overeen met de tekstkleur en de lijndikte volgt de strikdikte van de tekst. Labels bij vette lijnen gebruiken de hoofdkleur; gewone labels de omschrijvingskleur.
- `--mmd-group` bepaalt de achtergrond van geneste groeperingen, `--mmd-card` die van knooppunten. `--mmd-node` kan de knooppuntachtergrond overschrijven.
- Kleuren die in de grafiek met `style` of `classDef` zijn gespecificeerd, hebben voorrang op de standaardstijl.
