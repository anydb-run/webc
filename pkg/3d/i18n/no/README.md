# @webc.site/3d

WGSL-komprimering, Rspack-laster og WebGPU-validerings- og benchmarkkommandolinjeverktøy for WebC 3D-ressurser. Null kjøretidsavhengigheter, ingen dekoding i nettleseren.

Komponentforhåndsvisning og nettstedbygging deler samme logikk for shaderkomprimering. Forhåndsvisningsinngangen genereres i minnet uten å skrive midlertidige skript. Skriptet bruker komprimereren via standardeksporten `import pack from '@webc.site/3d'`.

## Installasjon og automatisk komprimering

Installer som en valgfri utviklingsavhengighet:

```sh
bun i -D @webc.site/3d
```

Når prosjektet har installert `@webc.site/3d`, vil `@webc.site/rsbuild` automatisk bruke `@webc.site/3d/loader.js` til å komprimere alle `*.wgsl.js`-filer under produksjonsbygging; nettsteder uten denne pakken installert blir ikke påvirket i det hele tatt.

## Kommandolinje

- `webc-3d mesh <asset-katalog...>`: Kontrollerer genererte indekser, segmentgrenser og Safari-kompatibilitet, uten å åpne nettleser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimerer shaderen og skriver ut raw / gzip / Brotli-størrelse og komprimeringsforhold
- `webc-3d check <shader.wgsl.js...>`: Bruk `--browser chrome|webkit|safari|both|all` for å velge nettleser (standard: `chrome`, `both` er headless `chrome` og offscreen `webkit`). Kompilerer samtidig utfaltet og minifisert form, og avslutter med ikke-nullstatus ved feil eller advarsler
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Leser `bench.js` i asset-katalogen og måler shader-størrelse, initialisering, CPU- og WebGPU-varighet
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Eksporterer skjermbilder for hver fase iht. `bench.js`. Ved `--diff` utskrives pixelavviksstatistikk
- `webc-3d preview <assetDir> [-p 3200]`: starter en sanntidsforhåndsvisningstjeneste med veksling mellom lyst og mørkt bakgrunn og visning av bildefrekvens
- `webc-3d audit <target>`: Sjekker byggerkatalog eller URL. Standard er headless `chrome`; `--browser webkit` kjører macOS offscreen WebKit, `--browser both` kjører headless dual-engine. `--paths` angir sider, `--viewports` angir visningsflater, `--wait` angir ventetid i ms etter klar. Føresider med 3D-titler verifierer glyph-kontrast etter kontur er ferdig (URL-modus fanger ikke tidlige lastingfeil)
- Kjør `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` for å godkjenne komponenten direkte og hopp over bygging av nettstedet og sjekk av sider. Vil du se animasjonen alene, kjør `webc-3d preview ui/Captcha3d` og klikk på bildet for å spille av på nytt. Komponentens `bench.js` kan angi høyde via `cssHeight` og generere eksempelbyte i Bun med `fixture()`. I nettleseren mottar `poseMake(data)` eksemplet.
- `webc-3d verify <byggekatalog> <asset-kataloger...> -o <utdatakatalog>`: før levering kontrolleres mesh, shader, benchmark, keyframes og faktiske sider, én runde gjenbruker ett enkelt headless nettleser- eller Safari-automatiseringsvindu og frigir det ved avslutt, feil eller mottatt avbruddssignal; som standard brukes headless dual-engine `both` (`chrome` + offscreen `webkit`), et faktisk Safari-vindu lanseres kun ved eksplisitt angivelse av `--browser safari` eller `all`, støtter `WEBC_SAFARI_DRIVER=mcp` for å kalle systemets MCP-driver og `WEBC_SAFARI_DRIVER=tp` for separat verifisering av teknisk forhåndsutgave, returnerer ikke-null status ved feil
- Kildekoden for offscreen `webkit`-driveren ligger i `native/webkit/`; ved første kjøring kompileres den automatisk med `zig cc` (tilbakefall: `/usr/bin/clang`) og caches i `.cache/webkit-runner`
- Hvis Safari-automatisering ikke er godkjent, forsøker verktøyet kun ikke-interaktiv godkjenning; ved manglende rettigheter eller passordkrav rapporteres feil direkte

## Shaderbegrensninger

- Bruk kun engelske identifikatorer, desimale flyttallskonstanter og linjekommentarer; blokkommentarer vil få komprimeringen til å feile
- Behold inngangsnavn (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), attributtnavn og vektorkomponenter
- Etter endring av komprimeringsregler, bruk `webc-3d check` og `webc-3d shot --diff` for å validere kompilering og bildeekvivalens
