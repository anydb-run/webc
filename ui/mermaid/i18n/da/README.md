# Konvertér Mermaid-flydiagrammer til SVG

I demo-området skifter du mellem cache-grene, genforsøg ved fejl og servicegrupper, og redigering af kildekoden giver en direkte forhåndsvisning. Hvert eksempel bevarer sine ændringer uafhængigt; klik på »Gendan eksempel« for kun at nulstille det aktuelle eksempel.

Både browsere og servere kan generere flydiagrammer direkte uden at få adgang til sideelementer. Markdown-komponenten `Md` indlæser først rendereren, når den støder på en `mermaid`-kodeblok.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Adgangslag"]
    direction LR
    A["Gateway<br>9000"] --> B["Tjeneste"]
  end
  B ==>|Skriv| C[("Lagring")]`)
```

- `mermaid(src)` returnerer synkront en SVG-streng. Hvis diagramtypen ikke understøttes, eller der ikke findes nogen noder, returneres en tom streng, og `Md` bevarer den oprindelige kodeblok.
- `isFlowchart(src)` kontrollerer kun, om der er angivet `flowchart` eller `graph`. Ved separat import indlæses hverken layout- eller tegnekoden.
- Hvis du vil læse nodernes koordinater, kan du efter tur kalde `parseFlow(src)`, `layoutGraph(parsed)` og `renderSvg(layout)`. Hvis fortolkningen mislykkes, returnerer `parseFlow` `null`.

## Layout

- Understøtter `TD`, `TB`, `BT`, `LR` og `RL`. For indlejrede grupper kan retningen angives separat med `direction`.
- Gruppetitlen placeres over kanten, og den korte streg til venstre er justeret med kanten. Linjer, der går på tværs af lag, løber uden om det midterste lag. På smalle skærme kan der rulles vandret i diagrammet i `Md`.
- Mellemrum på hver side af forbindelsen kan udelades, f.eks. `A-->B`. Brug `A & B --> C` til at slå grene sammen, og brug `A -.->|重试| A` til at tegne en selvsløjfe.
- Noder kan linjeopdeles med `<br>`, `\n` eller linjeskift inden for anførselstegn. Den første linje viser navnet, mens efterfølgende linjer viser beskrivelsen i en mindre skriftstørrelse.
- Understøtter rektangler, rektangler med afrundede hjørner, kapsler, cylindre, romber, cirkler og subprocesnoder samt fuldt optrukne, stiplede og tykke linjer samt dobbeltrettede pile.

Noder kan også skrives som `A@{ shape: cyl, label: "数据库" }`. Ikke-understøttede former vises som rektangler med etiketten. Forbindelser kan bære numre, men animationer og brugerdefinerede kurver understøttes endnu ikke.

## Udvidelser og validering

- Når der tilføjes ny nod-syntax, skal start- og sluttegn samt formnavnet registreres i formskemaet i `node.js`. Lange starttegn placeres før korte, så f.eks. `[[` matcher før `[`.
- `scan.js` identificerer grænserne for sætninger, egenskaber og etiketter. Kommata, semikolon og linjeskift inden for anførselstegn bevares, og parenteser i egenskabsværdier kan være indlejret. Stil valideres fortsat separat af `style.js`.
- `rank.js` gennemløber noder med en eksplicit stak og fjerner kun tilbage-kanter og duplikerede kanter, når lag beregnes. `route.js` tildeler porte ud fra de oprindelige forbindelser og sampler kun kurver, hvis der er etiketter på forbindelserne i diagrammet.
- Efter ændringer af syntaxen eller layoutet skal du køre `bun test test/mermaid.test.js test/dist.test.js` for at kontrollere diagramstrukturen, koordinaterne og størrelsen af den kode, der importeres efter behov. Brug demonstreringen på siden til at efterprøve grene, selvsløjfer og grupper.

## Farveskema

Den yderste gruppe og etiketterne på linjerne er gennemsigtige, indlejrede grupper er lysegrå, og noderne har hvid baggrund. Linjerne afbrydes ved etiketternes kanter, så de ikke løber gennem teksten. Der anvendes som standard ingen skygger.

- `--mmd-border` styrer ensartet kanterne omkring grupper og noder.
- `--mmd-accent` styrer den korte streg under titlen, den tykke linje og dens etiket og bruger som standard sitets primærfarve `--c-main`. `--mmd-line` styrer almindelige linjer.
- `--mmd-fg` og `--mmd-sub` styrer henholdsvis primærtekst og beskrivelsestekst. Etiketter på linjer anvender halvfed skrift, og kantens farve svarer til tekstens. Linjetykkelsen tilpasses tekstens stregtykkelse; etiketter for tykke linjer anvender primærfarven, mens almindelige etiketter anvender farven for beskrivelsestekst.
- `--mmd-group` styrer baggrundsfarven for indlejrede grupper, og `--mmd-card` styrer nodernes baggrundsfarve. `--mmd-node` kan overskrive nodernes baggrundsfarve.
- Noder, der i diagrammet har fået angivet farver med `style` eller `classDef`, prioriteres frem for standardstilen.
