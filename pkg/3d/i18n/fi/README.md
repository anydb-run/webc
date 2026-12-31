# @webc.site/3d

Komentoriv työkalu WebC 3D -assetteja varten: WGSL-puristinka, Rspack-lataaja ja WebGPU-validointi- ja benchmarki. Ei runtime-riippuvuuksia; selaimessa ei tarvita purkua.

Komponentiesittely ja sivuston koonti käyttävät samaa varjostinpuristuslogiikkaa. Esittelyn päätepiste luodaan muistiin ilman väliaikaisen skriptin kirjoittamista. Skripti käyttää pakkaajaa oletusarvoisella tuonnilla `import pack from '@webc.site/3d'`.

## Asennus ja automaattinen pakkaus

Asennus valinnaisena kehitysriippuvuutena:

```sh
bun i -D @webc.site/3d
```

Kun projektissa on asennettu `@webc.site/3d`, `@webc.site/rsbuild` käyttää tuotantorakennuksessa automaattisesti `@webc.site/3d/loader.js` -puristinta kaikkiin `*.wgsl.js` -tiedostoihin; projektit, joissa pakettia ei ole asennettu, eivät vaikuttu lainkaan.

## Komentorivi

- `webc-3d mesh <materiaalihakemisto...>`: Tarkistaa luodun indeksin, segmenttirajat ja Safari-yhteensopivuuden; selainta ei tarvitse avata
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Puristaa shader-tiedoston ja tulostaa raw / gzip / Brotli -koot sekä puristussuhde
- `webc-3d check <shader.wgsl.js...>`: Valitse selain: `--browser chrome|webkit|safari|both|all` (oletus `chrome`, `both` = headless `chrome` + offscreen `webkit`); kompioi sekä avattu että minisoitunut muoto; jos virheitä tai varoituksia esiintyy, lopeta ei-nolla poistumisasemalla
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Lue asset-kansion `bench.js`, mitaa shaderin koon, alustus-, CPU- ja WebGPU-suoritusajat
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Vie `bench.js`:n mukaisesti vaihekohtaiset ruotukuvat; jos `--diff` on määritetty, tulostaa pikselivirhe-tilastot
- `webc-3d preview <assetDir> [-p 3200]`: Käynnistää reaaliaikaisen esikatselupalvelun, jossa on vaalea/tumma taustavaihtoehto ja fps-näyttö
- `webc-3d audit <target>`: Tarkista build-kansio tai verkko-osoite; oletuksena headless `chrome`, `--browser webkit` ajaa macOS:n offscreen WebKit, `--browser both` ajaa headless kaksoismoottorin; määritä sivut: `--paths`, näyttöalueet: `--viewports`, valmiuden jälkeinen odotus millisekunteissa: `--wait`; etusivu, jossa on 3D-otsikko, tarkistaa glyyfikontrastin konturoinnin jälkeen (URL-moodi ei havaitse varhaisia latausvirheitä)
- Komennon `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` avulla komponentti voidaan hyväksyä suoraan sivuston rakentamisen ja sivutarkastelun ohittaen. Animaation erillistä katselua varten aja komento `webc-3d preview ui/Captcha3d` ja klikkaa ruutua uudelleensoittoa varten. Komponentin tiedosto `bench.js` voi määrittää korkeuden parametrella `cssHeight`, generoida esimerkkitavut Bun-ympäristössä funktiolla `fixture()`, ja selaimen `poseMake(data)`-funktio vastaanottaa kyseisen näytteen.
- `webc-3d verify <build-kansio> <asset-kansio...> -o <tulostuskansio>`: Tarkista ennen toimitusta meshit, shaderit, benchmark-testit, avainkehkeet ja todelliset sivut; yhdessä ajossa hyödynnetään uudelleen yhtä headless-selainta tai Safari-automatisointuikkunaa, joka vapautetaan lopussa, virheessä tai keskeytyssignaalin vastaanotettaessa; oletuksena headless kaksoismoottori `both` (`chrome` + offscreen `webkit`), vain kun `--browser safari` tai `all` on eksplisiittisesti määritetty, käynnistetään todellinen Safari-ikkuna; tukee `WEBC_SAFARI_DRIVER=mcp` järjestelmän MCP-ajurin kutsumiseen ja `WEBC_SAFARI_DRIVER=tp` teknisen esikatteen validointiin; virheen tapauksessa lopeta ei-nolla poistumisasemalla
- Offscreen `webkit`-ajurin lähdekoodi sijaitsee hakemistossa `native/webkit/`; ensimmäisellä ajolla kompioi automaattisesti `zig cc`:llä (paluuvaihtoehtona `/usr/bin/clang`) ja sijoita väliairastoksi hakemistoon `.cache/webkit-runner`
- Kun Safari-automatisointilupa ei ole myönnetty, työkalu yrittää ainoastaan ei-vuorovaikutteisen luvan saannin; jos luvut puuttuvat tai salasanaa vaaditaan, työkalu tuottaa virheen välittömästi

## Shader-rajaukset

- Vain englanninkieliset tunnisteet, desimaalilukuarit ja rivikommentit; lohkot kommentit aiheuttavat puristuksen epäonnistumisen
- Säilytä syöttönimet (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ominaisuusnimet ja vektorikomponentit
- Puristus sääntöjen muuttamisen jälkeen validoi käännös ja visuaalinen ekvivalenssi `webc-3d check` - ja `webc-3d shot --diff` -työkaluilla
