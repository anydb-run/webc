# @webc.site/3d

Kompresor WGSL, loader Rspack a příkazový nástroj pro ověřování a benchmarkování WebGPU určený pro 3D assety WebC. Žádné závislosti za běhu; prohlížeč nemusí data dekodovat.

Komponentní náhled a kompilace webu sdílejí stejnou logiku komprese shaderů. Vstup pro náhled se vytváří v paměti bez zapisování dočasných skriptů. Skript používá kompresor prostřednictvím výchozího exportu `import pack from '@webc.site/3d'`.

## Instalace a automatická komprese

Instalace jako volitelná vývojová závislost:

```sh
bun i -D @webc.site/3d
```

Po nainstalování balíčku `@webc.site/3d` do projektu používá `@webc.site/rsbuild` při produkčním sestavení automaticky `@webc.site/3d/loader.js` ke kompresi všech souborů `*.wgsl.js`; projekty, kde daný balíček není nainstalován, zůstávají zcela bez vlivu.

## Příkazový řádek

- `webc-3d mesh <adresář s assety...>`: kontrola vygenerovaného indexu, hranic segmentů a kompatibility se Safari, bez nutnosti otevírání prohlížeče
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: zkompresuje shader a vypíše velikost raw / gzip / Brotli a poměr komprese
- `webc-3d check <shader.wgsl.js...>`: pomocí `--browser chrome|webkit|safari|both|all` vybere prohlížeč (výchozí `chrome`, `both` je bezrozhranný `chrome` a mimoobrazovkový `webkit`), zároveň kompiluje rozbalený i komprimovaný stav a při chybách nebo varováních ukončí se nenulovým stavem
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: čte `bench.js` v adresáři assetů, měří velikost shaderu, inicializaci, CPU i WebGPU čas
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: podle `bench.js` exportuje snímky obrazovky jednotlivých fází, při zadání `--diff` vypíše statistiku pixelové chyby
- `webc-3d preview <assetDir> [-p 3200]`: spustí službu pro živý náhled se přepínáním světlého a tmavého pozadí a zobrazováním snímkové frekvence
- `webc-3d audit <target>`: kontroluje adresář buildu nebo URL; výchozí je bezrozhranný `chrome`, s `--browser webkit` se spustí mimoobrazovkový WebKit na macOS, s `--browser both` se spustí bezrozhranný režim s oběma enginy; `--paths` určuje stránky, `--viewports` výseky a `--wait` čekací čas po dosažení hotovosti v milisekundách; úvodní stránka s 3D titulem po dokončení obrysu ověří kontrast glyfů (režim URL nedokáže zachytit chyby z počátku načítání)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` přímo ověří komponentu a přeskočí sestavení webu i audit stránek. Chcete-li si animaci zobrazit samostatně, spusťte `webc-3d preview ui/Captcha3d` a kliknutím na obrazovku ji přehrajte znovu. Výšku komponenty lze v `bench.js` nastavit pomocí `cssHeight` a pomocí `fixture()` v Bunu vygenerovat ukázková data v bytech; `poseMake(data)` v prohlížeči tato data přijme.
- `webc-3d verify <adresář buildu> <adresář assetů...> -o <výstupní adresář>`: před odevzdáním kontroluje sítě, shadery, benchmarky, klíčové snímky a skutečné stránky; ve stejném běhu znovu používá jedno bezrozhranné okno prohlížeče nebo okno automatizace Safari a uvolní ho při ukončení, chybě nebo signálu přerušení; výchozí je bezrozhranný režim s oběma enginy (`both`: `chrome` + mimoobrazovkový `webkit`), skutečné okno Safari se spustí pouze při explicitním zadání `--browser safari` nebo `all`; podporuje `WEBC_SAFARI_DRIVER=mcp` pro volání systémového ovladače MCP a `WEBC_SAFARI_DRIVER=tp` pro samostatnou validaci technické preview, při selhání vrátí nenulový stav
- Zdrojová kóda mimoobrazovkového `webkit` ovladače je v `native/webkit/`, při prvním spuštění se automaticky kompiluje pomocí `zig cc` (fallback `/usr/bin/clang`) a cache se ukládá do `.cache/webkit-runner`
- Pokud není autorizována automatizace Safari, nástroj pouze zkusí neinteraktivní autorizaci; při chybějících oprávněních nebo při vyžadování hesla okamžitě vrátí chybu

## Omezení shaderů

- Používejte pouze anglické identifikátory, desetinné plovoucí konstanty a komentáře na řádku; blokové komentáře způsobí selhání komprese
- Udržujte názvy vstupních bodů (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), názvy atributů a složky vektorů
- Po úpravě pravidel komprese ověřte ekvivalentnost kompilace a obrazu pomocí `webc-3d check` a `webc-3d shot --diff`
