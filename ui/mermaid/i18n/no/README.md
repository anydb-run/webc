# Konverter Mermaid-flytdiagrammer til SVG

I demonstrasjonsområdet kan du bytte mellom hurtigbuffergrener, gjenprøving ved feil og tjenestegrupper. Rediger kildekoden for å se en forhåndsvisning. Hvert eksempel lagrer endringer separat, og å klikke på «Gjenopprett eksempel» tilbakestiller kun det aktuelle eksemplet.

Både nettlesere og servere kan generere flytdiagrammer direkte, uten å måtte få tilgang til sideelementer. Markdown-komponenten `Md` laster bare avspilleren når den møter en `mermaid`-kodeblokk.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Tilgangslag"]
    direction LR
    A["Gateway<br>9000"] --> B["Tjeneste"]
  end
  B ==>|Skriv| C[("Lagring")]`)
```

- `mermaid(src)` returnerer synkront en SVG-streng. Hvis diagramtypen ikke støttes, eller det ikke finnes noen noder, returneres en tom streng, og `Md` beholder den opprinnelige kodeblokken.
- `isFlowchart(src)` kontrollerer bare om det finnes en `flowchart`- eller `graph`-erklæring. Ved separat import lastes ikke oppsett- og tegnekoden.
- Hvis du trenger å lese nodkoordinatene, kan du anrope `parseFlow(src)`, `layoutGraph(parsed)` og `renderSvg(layout)` i rekkefølge. Ved feil under parsingen returnerer `parseFlow` `null`.

## Oppsett

- Støtter `TD`, `TB`, `BT`, `LR` og `RL`. For nestede grupper kan retningen angis separat med `direction`.
- Gruppetittelen ligger over rammen, og den korte linjen til venstre er justert med rammen. Forbindelser på tvers av lag går rundt utsiden av det midterste laget. På smale skjermer kan du rulle vannrett i `Md`-diagrammet.
- Mellomrom på begge sider av forbindelsene kan utelates, for eksempel `A-->B`. Bruk `A & B --> C` for å slå sammen grener, og `A -.->|Gjenprøv| A` for å tegne en selvsløyfe.
- Noder kan deles på linjer med `<br>`, `\n` eller linjeskift inne i anførselstegn. Første linje viser navnet, og påfølgende linjer viser beskrivelsen med mindre skriftstørrelse.
- Støtter rektangel, avrundet rektangel, kapsel, sylinder, rombe, sirkel og underprosessnoder, samt heltrukne linjer, stiplede linjer, tykke linjer og tohodede piler.

Noder kan også skrives som `A@{ shape: cyl, label: "数据库" }`. Ustøttede former viser merkelappen i et rektangel. Forbindelser kan ha numre, mens animasjoner og tilpassede kurver ikke støttes foreløpig.

## Utvidelser og validering

- Når du utvider nodesyntaksen, registrerer du start- og slutttegn samt formnavnet i formtabellen i `node.js`. Lange starttegn plasseres før korte, for eksempel matche `[[` før `[`.
- `scan.js` er ansvarlig for å finne grensene for setninger, egenskaper og merkelapper. Kommaer, semikolon og linjeskift inne i anførselstegn beholdes, og parenteser i egenskapsverdier kan være nøstet. Stilen valideres fortsatt separat av `style.js`.
- `rank.js` bruker en eksplisitt stabel til å traverse nodene og fjerner kun tilbakekanter og dupliserte kanter ved nivåberegning. `route.js` tilordner porter basert på de opprinnelige forbindelsene og sampler kun kurver når det finnes merkelapper på forbindelsene i diagrammet.
- Etter å ha endret syntaksen eller layouten, kjør `bun test test/mermaid.test.js test/dist.test.js` for å kontrollere diagramstrukturen, koordinatene og volumet ved behovsstyrt lasting. Bruk demosiden for å gjennomgå grener, selvsløyfer og grupper.

## Farger

Ytterste gruppe og forbindelsesetiketter er transparente, nestede grupper er lysegrå, og noder har hvit bakgrunn. Forbindelser brytes ved etikettrammen for å unngå å krysse teksten. Skygger brukes ikke som standard.

- `--mmd-border` styrer rammene for grupper og noder samlet.
- `--mmd-accent` styrer den korte tittellinjen, tykke linjer og etikettene deres, og bruker som standard nettstedets primærfarge `--c-main`. `--mmd-line` styrer vanlige forbindelser.
- `--mmd-fg` og `--mmd-sub` styrer henholdsvis hovedtekst og forklarende tekst. Forbindelsesetiketter bruker halvfet skrift, rammen har samme farge som teksten, linjebredden settes etter skriftens strektykkelse, etiketter for tykke linjer bruker primærfargen, og vanlige etiketter bruker fargen for forklarende tekst.
- `--mmd-group` styrer bakgrunnsfargen for nestede grupper, og `--mmd-card` styrer bakgrunnsfargen for noder. `--mmd-node` kan overstyre nodens bakgrunnsfarge.
- Noders fargesetting angitt med `style` eller `classDef` i diagrammet har prioritet over standardstilen.
