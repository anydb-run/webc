# @webc.site/3d

Kommandolinjeverktøy med WGSL-kompressor, Rspack-lastar og WebGPU-valideringsbenchmark for WebC 3D-asset. Inga runtime-avheng, og nettlesaren treng ikkje å dekode.

Komponentførehandsvising og sidebygging deler same logikk for shaderkomprimering. Førehandsvisingsinngangen blir generert i minnet utan å skrive mellombelse skript. Skriptet nyttar komprimeraren via standardutføringa `import pack from '@webc.site/3d'`.

## Installering og automatisk komprimering

Installer som valfritt utviklingsavheng:

```sh
bun i -D @webc.site/3d
```

Når prosjektet har installert `@webc.site/3d`, vil `@webc.site/rsbuild` automatisk bruke `@webc.site/3d/loader.js` for å komprimere alle `*.wgsl.js`-filer ved produksjonsbygging; nettstader utan pakka er heilt upåverka.

## Kommandolinje

- `webc-3d mesh <ressurskatalog...>`: Sjekk den genererte indeksen, segmentgrensene og Safari-kompatibiliteten, utan å opne nettlesaren
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Komprimerer shader og skriv ut storleik (raw / gzip / Brotli) og komprimeringsforhold
- `webc-3d check <shader.wgsl.js...>`: Bruk `--browser chrome|webkit|safari|both|all` for å velje nettlesjar (standard `chrome`, `both` er headless `chrome` og off-screen `webkit`), kompilar både utvida og komprimert form, og avslutar med ikkje-noll-avslutningskode ved feil eller varsel
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Les `bench.js` i ressursmappa og målar shaderstorleik, initialiseringstid, CPU- og WebGPU-tid
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Eksporterer skjermbilet for kvart steg i samsvar med `bench.js`; ved å angi `--diff` skriv han ut pikseltavikstatistikk
- `webc-3d preview <assetDir> [-p 3200]`: Startar ein sanntidsfjøljetjeneste med skifting mellom lys og mørk bakgrunn og vising av framfrekvens
- `webc-3d audit <target>`: Sjekkar byggemappe eller nettstad; standard er headless `chrome`, ein kan bruke `--browser webkit` for å køyre macOS off-screen WebKit og `--browser both` for headless dual-engine; bruk `--paths` for å angi sider, `--viewports` for å angje visingsflater og `--wait` for å angi ventetid i millisekund etter at alt er klart; forsida med 3D-titlar verifiserer glyfkontrast etter at svarteginga er ferdig (nettstadsmodus fangar ikkje opp feil i tidleg fase av lastinga)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` godkjenner komponenten direkte, utan bygging av nettsida og utan sidegranskingsgjennomgang. For å sjå berre animasjonen, køyr `webc-3d preview ui/Captcha3d` og klikk på biletet for å spele att. Komponentens `bench.js` kan angi høgde via `cssHeight` og generere dømebytter via `fixture()` i Bun, medan nettlesaren si `poseMake(data)` tek mot dette dømet.
- `webc-3d verify <byggemappe> <ressursmappe...> -o <utskriftsmappe>`: Sjekkar mesh, shaders, benchmarkar, nøkkelframar og sanne sider før levering; rebrukar eitt headless nettlesjar eller eitt automatisert Safari-vindaug i same økt og frigjer det ved avslutning, feil eller mottak av avbrotssignal; standard er headless dual-engine `both` (`chrome` + off-screen `webkit`), berre når `--browser safari` eller `all` er eksplisitt angitt blir eit reelt Safari-vindaug oppretta; støttar `WEBC_SAFARI_DRIVER=mcp` for å kalle systemets MCP-driver og `WEBC_SAFARI_DRIVER=tp` for å enkelt verifisere tekniske førhandsversjonar, returnerer ikkje-noll-avslutningskode ved mislukk
- Kjeldekoden for den off-screen `webkit`-driveren ligg i `native/webkit/`; ved fyrste køyring blir han automatisk kompilert med `zig cc` (med fallback til `/usr/bin/clang`) og lagret i `.cache/webkit-runner`
- Når Safari-automatiseringa ikkje er godkjend, prøver verktøyet berre interaksjonslaus godkjenning; ved manglande tilgang eller når passord krevast, gjev det ein feilmelding direkte

## Shader-krav

- Bruk berre engelske identifikatorar, desimale flyttetal-constantar og linjekommentarar; blokkkommentarar vil føre til at komprimeringa mislukkast
- Bevar inngangsnavna (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), eigenskapsnavna og vektorkomponentane
- Etter å ha endra komprimeringsreglane, bruk `webc-3d check` og `webc-3d shot --diff` for å verifisere kompilerings- og biletekvivalensen
