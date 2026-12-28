# @webc.site/3d

Amûrekî komand-line ji bo çavkaniyên WebC 3D: pakekerê WGSL, barkêrê Rspack û bargeha ceribandina WebGPU. Binketin dema-çarkûnînê tune; decodekirin di navgînê de pêwîst nîne.

Pêşdîtinên pêkhateyan û avakirina malperê heman lojîka kompresyona shaderan parve dikin. Xalê destpêkê yê pêşdîtinê di bîranînê de tê çêkirin û skriptekî demkî nayê nivîsandin. Skript bi hinardekirina standard a `import pack from '@webc.site/3d'` kompresorê bi kar tîne.

## Danîn û pakekirina xweber

Wekî binketekî pêşveçûnê ya ne-pêwîst bigirin:

```sh
bun i -D @webc.site/3d
```

Piştî ku `@webc.site/3d` di projeyê de hatiye danîn, `@webc.site/rsbuild` di sazkirina hilberandinê de xweber `@webc.site/3d/loader.js` bikar tîne da ku hemû pelên `*.wgsl.js` bopake; cihên ku vê pakêtê danine bi tevahî bandor nabînin.

## Komand-line

- `webc-3d mesh <dîrektora çavkariyê...>`: Indexa afirandî, sînorên parçeyan û lihevhatina bi Safari ve kontrol dike, bêyî vekirina gerokê
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: şêrderê bopake û mezinahiya raw / gzip / Brotli û rêjeya pakekirinê derdixe
- `webc-3d check <shader.wgsl.js...>`: bi `--browser chrome|webkit|safari|both|all` gerokê hilbijêre (bi destpêkê `chrome` ye, `both` wateya wê ya bêserûber `chrome` û offscreen `webkit` e), her du rewşa berfirehkirî û fêkirî li heman demî de komele bike, heke xeletî an agahdariyeke sêwiranê hebin bi rewşa ne-sifir derkeve
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: `bench.js` a di nav navenda çavkaniyê de bixwîne, mezinahiya shader, dema destpêkirinê, CPU û WebGPU biveşêre
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: li gorî `bench.js` wêneyên ekranê yên her qonaxê derxîne, dema `--diff` were diyarkirin agahdariya xebata pixelan bide der
- `webc-3d preview <assetDir> [-p 3200]`: xizmeta pêşbînkirina rast-rast ku guherîna paşxaneya tarî/ronahî û nîşandana rêjeya çarçove jî heye, destpêk dike
- `webc-3d audit <target>`: navenda avakirinê an URL kontrol bike; bi destpêkê wê ya bêserûber `chrome` bikar bîne, bi `--browser webkit` dikare WebKit a offscreen li macOS bimeşîne, bi `--browser both` du motorên bêserûber bimeşîne; bi `--paths` rûpelan diyar bike, bi `--viewports` dîmen diyar bike, bi `--wait` hejmara mîlîsanê çavkaniyê piştî amadebûnê diyar bike; rûpela sereke bi sernavên stereoskopişkî piştî quncdanê kontrastê xêzkirî kontrol dike (rewşa URL nikare xeletiyên destpêka barkirinê bixwîne)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` pêkhate rasterast dinirxîne, avakirina malperê û nirxandina rûpelan derbas dike. Ji bo temaşekirina tenê anîmasyonê, dikare `webc-3d preview ui/Captcha3d` were xebitandin; ji bo dubarekirina wê, li ekranê bitikînin. Di `bench.js` ya pêkhateyê de bilindahî bi `cssHeight` tê diyarkirin, `fixture()` di Bun de byte-nimûneyan çêdike, û `poseMake(data)` ya gerokê vê nimûneyê wergire.
- `webc-3d verify <navenda avakirinê> <navenda çavkaniyê...> -o <navenda derxistinê>`: berî danana dawî, tor, shader, testê bingehîn, çarçewekeyên sereke û rûpelên rastîn kontrol bike, di heman gava de geroka bêserûber a yek an jî pencereya otomatîk a Safari ji nû ve bikar bîne û dema ku bi dawî be, xeletî çêbe an nîşana bişkandinê were wergirtin berde; bi destpêkê du motorên bêserûber `both` (`chrome` + offscreen `webkit`) bikar bîne, tenê dema `--browser safari` an `all` bi awayekî diyar were diyarkirin pencereya rastîn a Safari destpê bike, piştgiriya `WEBC_SAFARI_DRIVER=mcp` ji bo bixwendina lîstika MCP ya sîstemê, `WEBC_SAFARI_DRIVER=tp` ji bo verastbûna xuyakirina teknîkî bi tena serê xwe, dema sûkesî de rewşa ne-sifir vedire
- Koda çavkaniya lîstika offscreen `webkit` li `native/webkit/` e, di yekem gava de bi xwecih `zig cc` (beriya `/usr/bin/clang`) kompile bike û li `.cache/webkit-runner` depîne
- Dema ku otomasyona Safari neyê destûrkirin, amûr tenê hewl dide destûrkirina bê-karûbarî; dema rewş tune be an şîlvekêşanê bixwaze, raster xeletî nîşan dide

## Sînorên şêrderê

- Tenê nîşanderekî îngilîzî, sabîta navîn a dehmî û naveroka rêyê bikar bînin; naveroka bloka di pakekirinê de dibe sedema têkçûnê
- Navgira destpêkê (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), navgira taybetmendiyan û beşên vektorê bimînin
- Piştî guherandina qawaideya pakekirinê, bi `webc-3d check` û `webc-3d shot --diff` komilasyon û wekhevîya dîtbar kontrol bikin
