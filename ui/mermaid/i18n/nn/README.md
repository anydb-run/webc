# Konverter Mermaid-flytskjema til SVG

I demoområdet byter du mellom cache-greiner, feilgjenar og tenestegrupper, og redigerer kjeldekoden for å få ein førehandsvising. Kvart døme lagrar endringane sine for seg, og å klikke på «Gjenopprett dømet» nullstill berre det aktuelle dømet.

Både nettlesaren og tenaren kan generere flytskjema direkte, utan å måtte få tilgang til elementsida. Markdown-komponenten `Md` lastar berre avbildaren når han møter ein `mermaid`-kodeblokk.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Tilgangslag"]
    direction LR
    A["Gate<br>9000"] --> B["Teneste"]
  end
  B ==>|Skriv| C[("Lagring")]`)
```

- `mermaid(src)` returnerer SVG-strengen synkront. Dersom diagramtypen ikkje er støtta eller det ikkje finst nokon nodar, returnerer han ei tom streng, og `Md` tek vare på den opphavlege kodeblokken.
- `isFlowchart(src)` kontrollerer berre om det finst ei `flowchart`- eller `graph`-erklæring. Når han blir importert åleine, lastar han ikkje utforming- eller teiknekoden.
- Dersom du treng å lese koordinatane til nodane, kan du kalle `parseFlow(src)`, `layoutGraph(parsed)` og `renderSvg(layout)` i rekkjefølgje. Dersom parsa mislykkast, returnerer `parseFlow` `null`.

## Utforming

- Støttar `TD`, `TB`, `BT`, `LR` og `RL`. Innfelte grupperingar kan få sin eigen retning spesifisert med `direction`.
- Gruppetittelen står over ramma, med ei kort strek på venstre side som er justert med ramma. Linjer som går mellom lag, går rundt utsida av mellomlaget. På smale skjermer kan du rulle horisontalt inni `Md`-diagrammet.
- Du kan utelate mellomrom på begge sider av ein tilkopling, til dømes `A-->B`. Bruk `A & B --> C` for å slå saman greiner, og `A -.->|gjenar| A` for å teikne ein sjølvsløyfe.
- Nodar kan bruke `<br>`, `\n` eller linjeskift innan i hermetekn for å dele opp i linjer. Første linja viser namnet, medan dei etterfølgjande linjene viser skildringa i mindre skriftstorleik.
- Støttar rektangel, rektangel med avrunda hjørne, kapsel, sylinder, rombe, sirkel og underprosessnodar, i tillegg til heiltrekte, stipla og tjukke linjer og dobbeltpilar.

Nodar kan òg skrivast som `A@{ shape: cyl, label: "数据库" }`. Forma som ikkje støttast viser etiketten i ein rektangel. Tilkoplingar kan ha nummer, men animasjonar og eigne kurver er ikkje støtta enno.

## Utviding og validering

- Når du legg til ny nodeteori, registrer start- og sluttmarkørar og formnamn i formtabellen i `node.js`. Set langare startmarkørar før kortare, til dømes matche `[[` før `[`.
- `scan.js` er ansvarleg for å finne grensene for setningar, eigenskapar og etikettar. Komma, semikolon og linjeskift innan i hermetekn verver bevarte. Parentesar i eigenskapsverdiar kan nestast. Stilt er framleis validert skilji av `style.js`.
- `rank.js` bruker ein eksplisitt stakk for å gå gjennom nodane, og fjernar berre tilbakeslembingar og duplikerte kanter når nivåa reknast ut. `route.js` tildelar portar etter dei opphavlege tilkoplingane; kurver vert berre samplede når det finst tilkoplingsetikettar i diagrammet.
- Etter endringar i syntax eller oppsett, køyr `bun test test/mermaid.test.js test/dist.test.js` for å kontrollere grafstruktura, koordinatane og storleiken på innhentingar etter behov. Bruk sideframvisinga for å sjå gjennom greiner, sjølvsløyfer og grupper.

## Fargebruk

Den ytterste gruppa og merkingane på linjene er gjennomsiktige, medan innfelte grupperingar har lysegrå bakgrunn og nodane har kvit bakgrunn. Linjene blir brotne ved ramma til merkinga, slik at dei ikkje går gjennom teksten. Som standard blir det ikkje brukt skuggar.

- `--mmd-border` styrer rammene til grupperingar og nodar på same måte.
- `--mmd-accent` styrer den korte streken under tittelen, den tjukke linja og merkinga hennar, og bruker som standard hovudfargen til staden, `--c-main`. `--mmd-line` styrer vanlege linjer.
- `--mmd-fg` og `--mmd-sub` styrer høvesvis hovudteksten og forklaringsteksten. Merkingar på linjer bruker halvfeitskrift, og ramma har same farge som teksten. Linjebreidda blir sett etter skriftstrokstykkelsen. Merkingar for tjukke linjer bruker hovudfargen, medan vanlege merkingar bruker fargen til forklaringsteksten.
- `--mmd-group` styrer bakgrunnsfargen til innfelte grupperingar, medan `--mmd-card` styrer bakgrunnsfargen til nodane. `--mmd-node` kan overskrive bakgrunnsfargen til nodane.
- Fargebruken for nodar som blir spesifisert med `style` eller `classDef` i diagrammet, har prioritet framfor standardstilen.
