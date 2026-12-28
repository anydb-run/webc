# @webc.site/3d

Skipanalínutól fyrir WebC 3D-aukahluti: WGSL-þjöppari, Rspack-hleðslari og WebGPU-vottunastaðall. Engar keyrslutíma-ásleitanir, engin afcóðun nauðsynleg í vafranum.

Forframvísun íhluta og smíði vefsíðu nota sömu röksemdafærslu fyrir þjöppun skuggamála. Forframvísunin er búin til í minninu án þess að skrifa tímabundin skrift. Skriftin notar þjöppann með sjálfgefinni útflutningi: `import pack from '@webc.site/3d'`.

## Uppsetning og sjálfvirk þjöppun

Setja upp sem valfrjálsan þróunaráskil:

```sh
bun i -D @webc.site/3d
```

Þegar `@webc.site/3d` er sett upp í verkefni, notar `@webc.site/rsbuild` sjálfvirkt `@webc.site/3d/loader.js` við framleiðslu til að þjappa öllum `*.wgsl.js` skrám; vefasíður án pakkains eru óháðar.

## Skipanalína

- `webc-3d mesh <auðlitaskrá...>`: Athuga samankostunna vísir, hlutaskil og samhæfingu við Safari, án þess að opna vafra
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: þjappa litrófinu og skila stærð í frumstigi / gzip / Brotli og þjöppunarhlutfalli
- `webc-3d check <shader.wgsl.js...>`：Veldu vafra með `--browser chrome|webkit|safari|both|all` (sjálfgefið `chrome`, `both` er hauslauss `chrome` og skjálautt `webkit`), týðir bæði safnað form og þjöppað form, skilur ónúllstöðu ef villur eða ávaranir eru til staðar
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：Lesur `bench.js` úr efnamöppu og mælir stærð shader, upphfærslu, CPU- og WebGPU-tíma
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：Gefur út skjákópi úr hverju stigi samkvæmt `bench.js`, gefur út píxelvilla tölfræði þegar `--diff` er tiltekið
- `webc-3d preview <assetDir> [-p 3200]`: ræsa rauntímarými með umskiptum á ljósum og dökum bakgrunni og myndatíðni
- `webc-3d audit <target>`：Skoðar byggingarmöppu eða vefslóð; sjálfgefið er hauslauss `chrome`, með `--browser webkit` keyrir macOS skjálautt WebKit, með `--browser both` keyrir hauslaust tvöfaldt; tilgreinir síður með `--paths`, sýnarmörk með `--viewports`, bíðstund í millisekúndum eftir tilbúningu með `--wait`; forsíða með 3D titli athugar stafrás eftir að ummáling er lokið (slóðarástand greinir ekki fyrstu aflösunarvillur)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` gagnsér eininguna beint og sleppir vefsíðubygging og gagnrými síðanna. Til að skoða hreyfinguna einu sér má keyra `webc-3d preview ui/Captcha3d` og smella á myndina til að spila aftur. `bench.js` einingarinnar gerir kleift að ákvarða hæð með `cssHeight` og mynda dæmisreitum í Bun með `fixture()`; `poseMake(data)` í vafan tekur við dæminu.
- `webc-3d verify <byggingarmappa> <efnamöppur...> -o <úttaksmappa>`：Afgöfuskönnun á 3D-neti, shader, miðpunktsprófunum, lykilatriðum og raunverulegum síðum; endurnýtir einn hauslausa vafra eða Safari sjálfvirkunarský í sama kórri og sleppir honum við lok, villu eða móttöku afbrotssignals; sjálfgefið er hauslaust `both` (`chrome` + skjálautt `webkit`), verður raunverulegt Safari ský aðeins ef `--browser safari` eða `all` er tiltekið, stýrir `WEBC_SAFARI_DRIVER=mcp` MCP stjórnunarkerfi, `WEBC_SAFARI_DRIVER=tp` til að sannreyna tækniverslun, skilur ónúllstöðu við villu
- Skjálautt `webkit` stjórnunarkóði er í `native/webkit/`, fyrsta keyrslan notar sjálfvirk `zig cc` (tilbúningur `/usr/bin/clang`) til að byggja og geyma í `.cache/webkit-runner`
- Þegar Safari-sjálfvirkun hefur ekki fengið leyfi, reynir verkfærið aðeins á heimild án notendaskilnaðar; ef leyfi vantar eða slóð krefst, er villukóði skilað strax

## Takmarkanir litrófs

- Notaðar eru aðeins enskar skilmerkingar, tíundarfluttfærufastar og línuskýringar; klússkýringar valda því að þjöppun mistekist
- Geyma innkomunöfnin (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), eiginleikanöfnin og vigurvegaleiðir
- Eftir breytingu á þjöppunarreglum, nota `webc-3d check` og `webc-3d shot --diff` til að staðfesta túlkun og sjónræna jöfnuð
