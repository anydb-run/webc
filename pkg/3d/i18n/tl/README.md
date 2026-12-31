# @webc.site/3d

WGSL compressor, Rspack loader, at WebGPU verification benchmark CLI tool para sa WebC 3D assets. Walang runtime dependency, hindi na kailangan ang decoding sa browser.

Ang component preview at site build ay parehong gumagamit ng parehong shader compression logic. Ang preview entry point ay nabubuo sa memorya nang hindi nagsusulat ng pansamantalang script. Ginagamit ng script ang compressor sa pamamagitan ng default export na `import pack from '@webc.site/3d'`.

## Pag-install at awtomatikong compression

I-install bilang optional na development dependency:

```sh
bun i -D @webc.site/3d
```

Kapag na-install ang `@webc.site/3d`, awtomatikong gagamitin ng `@webc.site/rsbuild` ang `@webc.site/3d/loader.js` upang i-compress ang lahat ng `*.wgsl.js` file sa production build; ang mga site na walang naka-install ng package na ito ay ganap na walang maapekto.

## Command line

- `webc-3d mesh <direktoryo ng asset...>`: Susurihin ang nabubuong index, hangganan ng bawat segment, at kaangkopang gawa sa Safari; hindi kailangang buksan ang browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: I-compress ang shader at i-output ang raw / gzip / Brotli size at compression ratio
- `webc-3d check <shader.wgsl.js...>`: Piliin ang browser gamit ang `--browser chrome|webkit|safari|both|all` (default ay `chrome`; ang `both` ay headless `chrome` at offscreen `webkit`); sabay-sabay na i-compile ang expanded at minified states; kung may error o warning, lalabas sa non-zero exit status
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Bumabasa ng `bench.js` sa loob ng asset directory; sinusukat ang laki ng shader, oras ng initialization, at oras ng CPU at WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Nag-e-export ng screenshot sa bawat stage ayon sa `bench.js`; kapag tinukoy ang `--diff`, inilalabas ang pixel error statistics
- `webc-3d preview <assetDir> [-p 3200]`: I-launch ang real-time preview service na may dark/light background toggle at frame rate display
- `webc-3d audit <target>`: Sinusuri ang build directory o URL; default ay headless `chrome`; maaaring gamitin ang `--browser webkit` para sa offscreen WebKit sa macOS, at `--browser both` para sa headless dual-engine; gamitin ang `--paths` para sa mga page, `--viewports` para sa viewport, at `--wait` para sa bilang ng milis segundo ng paghihintay pagkatapos ready; ang home page na may 3D title ay susuriin ang glyph contrast pagkatapos ng stroke rendering (hindi ma-capture ng URL mode ang mga early-load errors)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` Direktang ma-verify ang komponente, walang site build at page audit. Para magiisang pansamin ang animasyon, maaaring i-run ang `webc-3d preview ui/Captcha3d`, i-click ang screen para i-replay. Ang `bench.js` ng komponente ay maaaring mag-set ng taas gamit ang `cssHeight`, at mag-generate ng sample bytes gamit ang `fixture()` sa Bun; tinatanggap ng browser ang sample sa pamamagitan ng `poseMake(data)`.
- `webc-3d verify <buildDir> <assetDir...> -o <outputDir>`: Pre-delivery check ng mesh, shader, benchmark, keyframe, at real page; sa isang round, ginagamit ang isang headless browser o Safari automation window at inilalabas sa pagtatapos, pagkapag-iral ng error, o pagkatanggap ng interrupt signal; default ay headless dual-engine `both` (`chrome` + offscreen `webkit`); tinutuloy ang real Safari window lamang kung eksplisitong tinukoy ang `--browser safari` o `all`; sinusuportahan ang `WEBC_SAFARI_DRIVER=mcp` para sa pag-call ng system MCP driver at `WEBC_SAFARI_DRIVER=tp` para sa standalone na pag-verify ng technical preview; kung may pagkakamali, bumabalik ang non-zero status
- Ang source code ng offscreen `webkit` driver ay nasa `native/webkit/`; sa unang run, awtomatikong aayusin gamit ang `zig cc` (fallback ay `/usr/bin/clang`) at naka-cache sa `.cache/webkit-runner`
- Kapag hindi pa awtorisado ang Safari automation, susubok lamang ang tool ng non-interactive authorization; kapag kulang ang permission o nangangailangan ng password, agad na nagbabagaw ng error

## Mga constraint ng shader

- Gamitin lamang ang English identifiers, decimal floating-point constants, at line comments; ang block comments ay magpapatibay sa compression
- I-retain ang entry names (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), property names, at vector components
- Pagkatapos i-modify ang compression rules, gumamit ng `webc-3d check` at `webc-3d shot --diff` upang i-verify ang compilation at visual equivalence
