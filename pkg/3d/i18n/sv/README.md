# @webc.site/3d

Kommandoradsverktyg för WebC 3D-tilgångar med WGSL-kompressor, Rspack-laddare och WebGPU-valideringsreferens. Inga runtimeberoenden; ingen dekodering krävs i webbläsaren.

Komponentförhandsvisning och webbplatsbyggare delar samma logik för shaderkomprimering. Förhandsvisningsingången genereras i minnet utan att skriva tillfälliga skript. Skriptet använder komprimeraren via standardexporten `import pack from '@webc.site/3d'`.

## Installation och automatisk komprimering

Installera som valfritt utvecklingsberoende:

```sh
bun i -D @webc.site/3d
```

När ett projekt har `@webc.site/3d` installerat kommer `@webc.site/rsbuild` vid produktionsbygge automatiskt att använda `@webc.site/3d/loader.js` för att komprimera alla `*.wgsl.js`-filer; webbsajter som inte har paketet installerat påverkas inte alls.

## Kommandorad

- `webc-3d mesh <assetkatalog...>`: kontrollera den genererade indexen, segmentgränserna och Safari-kompatibiliteten utan att behöva öppna webbläsaren
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimerar shadern och skriver ut storlekar samt komprimeringsgrader för raw / gzip / Brotli
- `webc-3d check <shader.wgsl.js...>`：Använd `--browser chrome|webkit|safari|both|all` för att välja webbläsare (standard `chrome`, `both` motsvarar headless `chrome` och avskärmad `webkit`), kompilerar både expanderat och komprimerat läge och avslutar med icke-nollstatus om fel eller varningar finns
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：Läser `bench.js` i assetkatalogen och mäter shaderstorlek, initiering samt CPU- och WebGPU-tider
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：Exporterar skärmdumpar per etapp enligt `bench.js`; om `--diff` angivs produceras statistik över pixelavvikelser
- `webc-3d preview <assetDir> [-p 3200]`: startar en realtidsförhandsvisningstjänst med växling mellan ljus och mörk bakgrund samt visning av bildhastighet
- `webc-3d audit <target>`：Verifierar byggkatalog eller webbadress; standard är headless `chrome`, med `--browser webkit` körs avskärmad WebKit på macOS och med `--browser both` körs headless dubbelmotor; använd `--paths` för att ange sidor, `--viewports` för att ange visningsfönster och `--wait` för att ange väntetid i ms efter beredskap; startsida med 3D-titlar verifierar glyfkontrast efter att streckningen är klar (webbadressläget kan inte fånga fel i tidig laddningsfas)
- Kör `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` för att direkt verifiera komponenten och hoppa över webbplatsbygge samt sidauditering. För att enbart visa animationen kan du köra `webc-3d preview ui/Captcha3d` och klicka på visningen för att spela om. Komponentens `bench.js` kan ange höjden via `cssHeight`, generera exempelbytes i Bun via `fixture()`, och webbläsarens `poseMake(data)` tar emot detta exempel.
- `webc-3d verify <byggkatalog> <assetkataloger...> -o <utkatalog>`：Verifierar mesh, shader, benchmark, keyframes och faktiska sidor innan leverans; en enda headless webbläsare eller ett Safari-automationsfönster återanvänds under samma körning och släpps vid avslut, fel eller avbrottssignal; standard är headless dubbelmotor `both` (`chrome` + avskärmad `webkit`), ett faktiskt Safari-fönster startas endast vid explicit `--browser safari` eller `all`, stödjer `WEBC_SAFARI_DRIVER=mcp` för systemets MCP-drivrutin samt `WEBC_SAFARI_DRIVER=tp` för separat verifiering av teknisk förhandsvisning; returnerar icke-nollstatus vid fel
- Källkoden för den avskärmade `webkit`-drivrutinen finns i `native/webkit/`; vid första körningen kompileras den automatiskt med `zig cc` (fallback `/usr/bin/clang`) och cachas i `.cache/webkit-runner`
- När Safari-automatisering inte är auktoriserad försöker verktyget enbart icke-interaktiv auktorisering; vid saknade behörigheter eller lösenordsfråga rapporteras felen direkt

## Shaderbegränsningar

- Använd endast engelska identifikatorer, decimala flyttalskonstanter och radkommentarer; blockkommentarer gör att komprimeringen misslyckas
- Behåll ingångsnamnen (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), egenskapsnamnen samt vektorkomponenterna
- Efter att ha ändrat komprimeringsreglerna, använd `webc-3d check` och `webc-3d shot --diff` för att verifiera att kompilerings- och bildresultaten är ekvivalenta
