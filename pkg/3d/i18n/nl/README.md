# @webc.site/3d

Commandlinegereedschap voor WGSL-compressie, Rspack-loader en WebGPU-validatie- en benchmarking van WebC 3D-assets. Geen runtime-afhankelijkheden, de browser hoeft niets te decoderen.

Componentvoorvertoning en sitebouw delen dezelfde logica voor shadercompressie. De preview wordt in het geheugen gegenereerd zonder tijdelijke scripts te schrijven. Het script gebruikt de compressor via de standaardexport `import pack from '@webc.site/3d'`.

## Installatie en automatische compressie

Installeren als optionele dev-afhankelijkheid:

```sh
bun i -D @webc.site/3d
```

Nadat `@webc.site/3d` in het project is geïnstalleerd, gebruikt `@webc.site/rsbuild` tijdens een productiebuild automatisch `@webc.site/3d/loader.js` om alle `*.wgsl.js`-bestanden te comprimeren; sites zonder dit pakket worden volledig niet beïnvloed.

## Commandline

- `webc-3d mesh <asset directory...>`: controleert de gegenereerde index, segmentgrenzen en Safari-compatibiliteit; geen browser vereist
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprimeert de shader en geeft de ruwe / gzip / Brotli-grootte en de compressieverhouding
- `webc-3d check <shader.wgsl.js...>`: gebruik `--browser chrome|webkit|safari|both|all` om de browser te kiezen (standaard `chrome`; `both` is headless `chrome` en offscreen `webkit`), compileert zowel de uitgebreide als de gecomprimeerde vorm en sluit af met een niet-nulstatus bij fouten of waarschuwingen
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: leest `bench.js` in de assetmap en meet de shadergrootte, initialisatietijd, CPU- en WebGPU-verwerkingstijd
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exporteert per fase screenshots volgens `bench.js`; bij opgegeven `--diff` worden pixelafwijkingsstatistieken uitgevoerd
- `webc-3d preview <assetDir> [-p 3200]`: start een realtime-previewserver met schakeling tussen lichte en donkere achtergrond en weergave van de framesnelheid
- `webc-3d audit <target>`: controleert een buildmap of een URL; standaard headless `chrome`, met `--browser webkit` draait macOS offscreen WebKit en met `--browser both` headless dubbele engines; gebruik `--paths` voor pagina's, `--viewports` voor vensters en `--wait` voor de wachttijd in ms na gereedheid; een startpagina met een 3D-titel toetst na het voltooien van de omtrek het contrast van de lettervormen (URL-modus kan fouten in de laadfase niet vastleggen)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` verifieert het component rechtstreeks en slaat de sitebuild en de paginaaudit over. Om de animatie afzonderlijk te bekijken, voert u `webc-3d preview ui/Captcha3d` uit en klikt u op het beeld om de herhaling te starten. Met het `bench.js` van het component kunt u de hoogte via `cssHeight` specificeren en via `fixture()` in Bun voorbeeldbytes genereren; de browserfunctie `poseMake(data)` ontvangt dat voorbeeld.
- `webc-3d verify <buildmap> <assetmappen...> -o <outputmap>`: controleert vóór oplevering meshes, shaders, benchmarks, keyframes en live pagina's; hergebruikt binnen één cyclus één headless browser of Safari-automatiseringsvenster en vrijgegeven dit bij afsluiting, fout of ontvanging van een interruptsignaal; standaard headless dubbele engines `both` (`chrome` + offscreen `webkit`), een echt Safari-venster wordt alleen opgestart bij expliciete `--browser safari` of `all`, ondersteunt `WEBC_SAFARI_DRIVER=mcp` voor het systeem-MCP-stuurprogramma en `WEBC_SAFARI_DRIVER=tp` voor apart verifiëren van een technische preview; geeft bij mislukking een niet-nulstatus terug
- De broncode van de offscreen `webkit`-driver staat in `native/webkit/`; bij eerste uitvoering wordt automatisch gecompileerd met `zig cc` (fallback `/usr/bin/clang`) en gecache in `.cache/webkit-runner`
- Als Safari-automatisering niet is toegestaan, probeert het tool uitsluitend niet-interactieve autorisatie; bij ontbrekende rechten of een wachtwoordvraag wordt direct een fout gerapporteerd

## Shaderconstraints

- Gebruik uitsluitend Engelse identificatoren, decimale floating-pointconstanten en lijncommentaar; blokcommentaar leidt tot compressiefouten
- Behoud de entrypuntaan (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), attribuutnamen en vectorcomponenten
- Na het aanpassen van compressieregels, valideer compilatie en beeldgelijkheid met `webc-3d check` en `webc-3d shot --diff`
