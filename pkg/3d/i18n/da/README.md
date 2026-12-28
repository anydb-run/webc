# @webc.site/3d

Kommandolinjeværktøj med WGSL-kompressionsværktøj, Rspack-loader og WebGPU-valideringsbenchmark til WebC 3D-aktiver. Nul runtime-afhængigheder; browseren behøver ikke at dekode.

Komponentforhåndsvisning og sitebygning deler den samme logik for shaderkomprimering. Forhåndsvisningsindgangen genereres i hukommelsen uden at skrive midlertidige scripts. Scriptet bruger komprimereren via standardudførslen `import pack from '@webc.site/3d'`.

## Installation og automatisk komprimering

Installeres som valgfri udviklingsafhængighed:

```sh
bun i -D @webc.site/3d
```

Når projektet har installeret `@webc.site/3d`, bruger `@webc.site/rsbuild` automatisk `@webc.site/3d/loader.js` til at komprimere alle `*.wgsl.js`-filer i produktionen; sites uden pappen er fuldstændig upåvirket.

## Kommandolinje

- `webc-3d mesh <assetmappe...>`: Kontrollerer den genererede indeks, segmentgrænser og Safari-kompatibilitet uden at åbne en browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimerer shaderen og udskriver raw / gzip / Brotli-størrelser samt komprimeringsforhold
- `webc-3d check <shader.wgsl.js...>`: Brug `--browser chrome|webkit|safari|both|all` til at vælge browser (standard: `chrome`, `both` er headless `chrome` og offscreen `webkit`); kompilere både udvidet og minimeret form; afsluter med ikke-nul status ved fejl eller advarsler
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Læser `bench.js` i assetkatalogen og måler shaderstørrelse, initialiseringstid, CPU-tid og WebGPU-tid
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Eksporterer skærmdumps pr. trin efter `bench.js`; ved `--diff` udskrives pixelafvigselsstatistik
- `webc-3d preview <assetDir> [-p 3200]`: starter en live-preview-service med skift mellem mørk og lys baggrund samt visning af billedhastighed
- `webc-3d audit <target>`: Kontrollerer buildkatalog eller URL; bruger standardmæssigt headless `chrome`, kan køre macOS offscreen WebKit med `--browser webkit` eller headless dual-engine med `--browser both`; angiv sider med `--paths`, viewports med `--viewports` og millisekunder at vente efter klar med `--wait`; startsiden med 3D-titel verificerer glyphkontrast efter udtegning (URL-tilstand kan ikke fange fejl ved tidlig indlæsning)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` verificerer komponenten direkte og springer over sitebyggeri og sideinspektion. Vil du kun se animationen, kan du køre `webc-3d preview ui/Captcha3d` og klikke på billedet for at afspille den igen. Komponentens `bench.js` kan angive højde via `cssHeight`, og `fixture()` genererer eksempelbytes i Bun, som browserens `poseMake(data)` modtager.
- `webc-3d verify <buildkatalog> <assetkatalog...> -o <udkatalog>`: Kontrollerer mesh, shaders, benchmarks, keyframes og reelle sider før overlevering; genbruger en enkelt headless browser eller Safari-automationsvindue i samme rundgang og frigiver ved afslutning, fejl eller interrupt-signal; bruger standardmæssigt headless dual-engine `both` (`chrome` + offscreen `webkit`), åbner kun et reelt Safari-vindue ved eksplicit `--browser safari` eller `all`; understøtter `WEBC_SAFARI_DRIVER=mcp` til at kalde systemets MCP-driver og `WEBC_SAFARI_DRIVER=tp` til at verificere teknisk preview separat; returnerer ikke-nul status ved fejl
- Kildekoden til offscreen `webkit`-driveren befinder sig i `native/webkit/`; ved første kørsel kompiles den automatisk med `zig cc` (fallback: `/usr/bin/clang`) og caches i `.cache/webkit-runner`
- Når Safari-automatisering ikke er godkendt, forsøger værktøjet kun ikke-interaktiv godkendelse; ved manglende rettigheder eller adgangskodekrav gives en direkte fejl

## Shaderbegrænsninger

- Brug kun engelske identifikatorer, decimale flydende-komma-konstanter og linjekommentarer; blok-kommentarer bevirker, at komprimeringen fejler
- Bevare indgangspunktnavne (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), attributnavne og vektorcomponenter
- Efter ændring af komprimeringsreglerne skal `webc-3d check` og `webc-3d shot --diff` bruges til at validere kompilerings- og billedækvivalens
