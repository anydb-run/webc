# WebC · Rammeverk for nettbaserte komponentar

Eit minimalistisk, rammefritt og funksjonelt system for nettbaserte komponentar, saman med eit verktøykjede for å byggje fleirspråklege statiske nettsider.

Kvar modul ligg i ei eiga katalog med kjeldekode, stil, fleirspråklege termar og førehandsvisingsinngangar. Modulane kan byggjast som rene ESM-produkt utan npm-avhengnader, som kan lastast ned og endrast direkte eller importerast via ei nettadresse.

Med utgangspunkt i [oxc-parser](https://www.npmjs.com/package/oxc-parser) blir `$i18n`-kall omforma under kompilering: Under utvikling hentar systemet termane etter tastenamn, og under publisering etter indeks. Når språket blir bytt, blir teksten i grensesnittet oppdatert på staden.

## Kom i gang raskt

Installer det globale kommandolinjeverktøyet (du må først installere [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Initialiser nettstaden, opprett komponentar, førehandsvis lokalt, importer offentlege komponentar etter behov og bygg den statiske nettstaden:

```sh
# Initialiser ein ny stad i arbeidsområdedirektoriet (samtidig kloning/oppdatering av webc og skill med automatisk oppretting av symboliske lenkjer)
webc init my-site

# Lag opp eit nytt komponentstillas
webc new Alert

# Start førehandsvising av nettstaden eller ein enkelt komponent (opna http://127.0.0.1:3000)
webc dev
webc dev Copy

# Last ned offentlege komponentar og avhengnadane deira til ext/webc (utan å endre package.json)
webc add Copy Toast

# Bygg ein frittståande komponentpakke i to steg (dist/dl inneheld kjeldekoden for nedlasting, medan dist/pub kan importerast direkte og distribuerast på npm)
webc dl
webc pub

# Bygg og førehandsvis den statiske nettstaden
webc site --preview
```

Du kan òg importere produktet frå det andre byggjestegget direkte i nettlesaren eller frontend-koden (reine stilkomponentar blir berre importerte for sideverknadane sine):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Når du utviklar i WebC-kjeldearkivet:

```sh
bun i
bun dev
bun test
```

## Dokumentasjonsnavigering

Kom i gang raskt:

- [Opprett og utvikle ein nettstad](./start/init.md): Installer verktøyet, initialiser nettstaden, forstå kva kvar katalog skal innehalde, og bruk kommandoar for lokal utvikling
- [Konfigurasjon og organisering av nettstaden](./start/site.md): Ruting i `site.nt`, gruppering med `index.nt` og `name.md`, og overskriving av malar
- [Gjenbruk av komponentar og administrering av symboliske lenkjer](./start/add.md): Gjenbruk offentlege komponentar med symboliske lenkjer og overføring av avhengnader via `webc add`

Komponentutvikling:

- [Utviklingsprosessen for komponentar](./guide/dev.md): Fire nivå i gjenbruksarkitekturen, oppretting med støttesystemet, skriving av logikk og godkjenningsprosessen
- [Stil og retningslinjer for sømlaus design](./guide/styl.md): Grunnsystema `Lg`/`Bg`/`Btn`, unngåing av klassekonfliktar og retningslinjene for flytande glas
- [Retningslinjer for skriving og feilsøking av demonstrasjonar](./guide/demo.md): Førehandsvising utan backend, fleirspråkleg innhald etter behov, varm oppdatering og kontrolliste for godkjenning i nettlesaren
- [Fleirspråkleg kompilering og dokumentasjonsretningslinjer](./guide/i18n.md): Format for termar, `$i18n`-makroar, oppdatering av dynamiske datakjelder og automatisk omsetjing med `webc tran`
- [Komponentsider](../../ui/): Bla gjennom alle publiserte modular og prøv interaktive demonstrasjonar i sanntid

Bygging og samarbeid:

- [To-stegsdistribusjon og import på nett for komponentar](./ship/pack.md): `webc dl`, `webc pub`, import via nett-URL og kompilering av frittståande termar
- [Bygging og publisering av statiske nettsider](./ship/deploy.md): Dei tre modusane `page`, `s3` og `app`, generering av indeks og kontrollar før innsending
- [Samarbeid med kunstig intelligens og Skill-retningslinjer](./ship/skill.md): Automatisk integrering med `webc.skill`, oversikt over retningslinjer og lukka samarbeidssyklus

## Pakkestruktur og katalogar

- [@webc.site/3d](../../pkg/3d/): Kompaktor for WGSL-shaders, Rspack-ladar og verktøy for WebGPU-validering. Sjå [dokumentasjonen for 3D-verktøya](../../pkg/3d/i18n/zh/README.md) for fleire detaljar
- [@webc.site/cli](../../pkg/cli/): Støttesystem, feilsøking, omsetjing, to-stegsdistribusjon, nedlasting av komponentar og kommandolinjeverktøy for å byggje nettsider. Sjå [dokumentasjonen for kommandolinja](../../pkg/cli/i18n/zh/README.md) for fleire detaljar
- [@webc.site/compile](../../pkg/compile/): Kompilator for `$i18n`-syntaxtrær, skannar for avhengnader og validerar språkpakkar med `.nt`-utviding
- [@webc.site/pugc](../../pkg/pugc/): Isomorf malingskompilator for Pug som genererer HTML for serveren og modular for inkrementell DOM på nettlesarsida
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin som integrerer validering for Stylus, ein generator for oppstartsinnstillingar og omforming under `$i18n`-kompilering
- [@webc.site/site](../../pkg/site/): Motor for statiske nettsider og fleirspråklege underpakkar basert på Pug og Markdown. Sjå [grensesnittet for nettstadsbygging](../../pkg/site/i18n/zh/README.md) for fleire detaljar

Ansvarsområde for katalogane:

- `ui/<modulnamn>/`: Alle førsteklasses modular som kan refererast til og lastast ned uavhengig. Dei er delte inn i reine JS-verktøy (med småkameleirnamn), grunnstil (med storkameleirnamn og reine stilsideverknader) og interaktive komponentar, komponentar for oppsett og 3D-komponentar (med storkameleirnamn og `demo/` og `i18n/<språk>/`). Sjå [komponentsidene](../../ui/) for ei fullstendig liste.
- `site/`: Samlingslaget for visingsnettstaden, som byggjer heile rammeverket og dei interaktive øyane med utgangspunkt i [site.nt](../../site/site.nt) og Pug-malar.

## Skill-retningslinjer for kunstig intelligens

Det delte standardrepositoriet `webc.skill` inneheld finslipte reglar for programmeringsagentar; å køyre `webc init my-site` eller `bun i` i ein nedstrømsstad (noko som utløyser `webc hook install`) vil begge kloner/oppdatere overordna katalogane `../webc` og `../skill` samstundes og opprette relative symboliske lenkjer automatisk. Fullstendig standardliste og samarbeidsprosessar finst i [Kunstig intelligens-samarbeid og Skill-standardar](./ship/skill.md), og før utvikling kan ein direkte slå opp i [Innebygde komponentar – hurtigreferanse](../../skill/ls.md).

## Test og verifisering

Køyr `bun test` og `bun run check` i rotkatalogen for arkivet. Testane dekkjer omforming av `$i18n` under kompilering, isolering av avhengnadsavgrensingar, køyretid for komponentar utan hovud, parserar for Markdown/MathML, to-stegsbygging for distribusjon og bygging av statiske nettsider. Sjå [fleirspråkleg kompilering og dokumentasjonsretningslinjer](./guide/i18n.md), [bygging og publisering av statiske nettsider](./ship/deploy.md) og [dokumentasjonen for kommandolinja](../../pkg/cli/i18n/zh/README.md) for detaljar om omsetjing og publisering.
