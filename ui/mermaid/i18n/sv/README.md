# Konvertera Mermaid-flödiagram till SVG

I demonstrationområdet kan du byta mellan cachegren, återförsök vid fel och tjänstegruppering. Redigera källkoden för att förhandsgranska. Varje exempel sparar sina ändringar separat, och klicket på "Återställ exempel" återställer endast det aktuella exemplet.

Både webbläsare och server kan direkt generera flödiagram utan att åtkomma sidens element. Markdown-komponenten `Md` laddar renderern först när den stöter på en `mermaid`-kodblok.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Åtkomstskikt"]
    direction LR
    A["Gateway<br>9000"] --> B["Tjänst"]
  end
  B ==>|Skrivning| C[("Lagring")])`
```

- `mermaid(src)` returnerar synkront en SVG-sträng. Om diagramtypen inte stöds eller om det saknas noder returneras en tom sträng, och `Md` behåller den ursprungliga kodbloken.
- `isFlowchart(src)` kontrollerar endast `flowchart`- eller `graph`-deklarationen; vid isolerad import laddas inte layout- och ritningskoden.
- För att läsa nodkoordinater kan du i följd anropa `parseFlow(src)`, `layoutGraph(parsed)` och `renderSvg(layout)`. Vid tolkningsfel returnerar `parseFlow` `null`.

## Layout

- Riktningarna `TD`, `TB`, `BT`, `LR`, `RL` stöds. Inbäddade grupper kan ange riktning separat med `direction`.
- Gruppens titel visas ovanför ramen, och den korta linjen till vänster är justerad mot ramen. Linjer som sträcker sig över flera lager ledas runt utanför det mellanliggande lagret. På smala skärmar kan man blämma horisontellt inom `Md`-diagrammet.
- Mellanslag på båda sidor om en anslutning kan utelämnas, t.ex. `A-->B`. Använd `A & B --> C` för att slå samman grenar och `A -.->|Återförsök| A` för att rita en självloop.
- Noder kan delas på rader med `<br>`, `\n` eller radbrytning inom citattecken. Första raden visar namnet, medan efterföljande rader visar beskrivningen med mindre teckenstorlek.
- Nodformer som stöds: rektangel, rektangel med rundade hörn, kapsel, cylinder, rhombus, cirkel och underprocess. Linjetyper: fast, streckad, tjock och med dubbla pilar.

Noder kan även skrivas som `A@{ shape: cyl, label: "数据库" }`. Okända former visas som rektanglar med etiketten. Anslutningar kan ha nummer, medan animationer och anpassade kurvor stöds ännu inte.

## Utökning och validering

- När du lägger till nodsyntax registrerar du start- och sluttecken samt formnamn i formtabellen i `node.js`. Långa starttecken placeras före korta, t.ex. matchas `[[` innan `[`.
- `scan.js` ansvarar för att lokalisera gränserna för satser, attribut och etiketter. Kommatecken, semikolon och radbrytningar inom citattecken bevaras, och parenteser i attributvärden kan nästlas. Stilen valideras fortfarande separat i `style.js`.
- `rank.js` genomlöper noder med en explicit stack och tar bort bakåtgående kanter samt dubbletter endast vid beräkning av nivåer. `route.js` fördelar portar enligt de ursprungliga anslutningarna och samplar kurvor endast när diagrammet innehåller anslutningsetiketter.
- Efter ändringar av syntax eller layout, kör `bun test test/mermaid.test.js test/dist.test.js` för att kontrollera diagramstrukturen, koordinaterna och volymen för inkludering vid behov. Använd sidans demonstration för att granska grenar, självloopar och grupperingar.

## Färgsättning

Yttre grupp och linjetiketter är genomskinliga, inbäddade grupper har ljusgrå bakgrund och noder har vit bakgrund. Linjer bryts vid etikettens ram så att de inte korsar texten. Skugga används inte som standard.

- `--mmd-border` styr enhetligt ramarna för både grupper och noder.
- `--mmd-accent` styr titelns korta linje, tjocka linjer och deras etiketter. Standardvärdet är sajtens huvudfärg `--c-main`. `--mmd-line` styr vanliga linjer.
- `--mmd-fg` och `--mmd-sub` styr huvudtexten respektive beskrivande text. Linjetiketter använder halvbråsstil, ram och text har samma färg, linjetjocklek anpassas efter textens strecktjocklek, tjocka linjers etiketter använder huvudfärgen och vanliga etiketter använder beskrivningstextens färg.
- `--mmd-group` styr inbäddade gruppers bakgrundsfärg, `--mmd-card` styr nodernas bakgrundsfärg. `--mmd-node` kan åsidosätta nodernas bakgrundsfärg.
- Nodfärger som anges med `style` eller `classDef` i diagrammet har företräde framför standardstilarna.
