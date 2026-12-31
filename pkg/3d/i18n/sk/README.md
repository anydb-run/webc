# @webc.site/3d

Nástroj riadacej riadky pre kompresiu WGSL, loader Rspack a benchmark overovania WebGPU – určený pre 3D aktívy WebC. Bez závislostí v runtime, prehliadač nemusí nič dekódovať.

Komponentný náhľad a tvorba lokality používajú spoločnú logiku kompresie shaderov. Náhľad sa vytvára v pamäti bez zapisovania do dočasného skriptu. Skript používa kompresor prostredníctvom predvoleného exportu `import pack from '@webc.site/3d'`.

## Inštalácia a automatická kompresia

Inštalácia ako voliteľná vývojová závislosť:

```sh
bun i -D @webc.site/3d
```

Po inštalácii `@webc.site/3d` v projekte použije `@webc.site/rsbuild` pri produkčnom zbere automaticky `@webc.site/3d/loader.js` na kompresiu všetkých súborov `*.wgsl.js`; lokality bez tohto balíka zostávajú úplne nedotknuté.

## Riadiaca riadka

- `webc-3d mesh <adresár zdrojov...>`: Skontroluje vygenerovaný index, hranice segmentov a kompatibilitu so Safari, bez potreby otvorenia prehliadača
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimuje shader a vypíše veľkosť raw / gzip / Brotli spolu s pomerom kompresie
- `webc-3d check <shader.wgsl.js...>`: používa `--browser chrome|webkit|safari|both|all` na výber prehliadača (predvolene `chrome`, `both` je headless `chrome` a offscreen `webkit`); súčasne kompiluje rozšírený aj kompresovaný formát; ak sa vyskytne chyba alebo upozornenie, ukončí sa s nenulovým stavom
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: číta `bench.js` v adresári assetov a meria veľkosť shaderu, čas inicializácie, CPU a WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: podľa `bench.js` exportuje snímky obrazovky pre každú fázu; pri určení `--diff` vypíše štatistiky pixlových odchýlok
- `webc-3d preview <assetDir> [-p 3200]`: spustí službu živého náhľadu s prepínaním svetlého/temného pozadia a indikátorom FPS
- `webc-3d audit <target>`: skontroluje adresár buildu alebo URL; predvolene používa headless `chrome`, s `--browser webkit` spustí offscreen WebKit na macOS, s `--browser both` headless obojmotor; s `--paths` určí stránky, s `--viewports` rozmery viditeľnej oblasti, s `--wait` čas čakania v ms po pripravení; úvodná stránka so 3D titulom po dokončení obrysovania overí kontrast znakov (režim URL nezachytí chyby z počiatočnej fázy načítania)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` priamo overí komponent a preskočí výstavbu webu aj audit stránok. Ak si chcete animáciu pozrieť samostatne, spustite `webc-3d preview ui/Captcha3d` a kliknutím na scénu ju prehráte znova. Súbor `bench.js` komponentu umožňuje výšku určiť parametrom `cssHeight`, vzorkové bajty generovať funkciou `fixture()` v prostredí Bun; na strane prehliadača túto vzorku prijíma funkcia `poseMake(data)`.
- `webc-3d verify <buildDir> <assetDirs...> -o <outDir>`: pred odovzdáním skontroluje mriežku, štery, benchmarky, kľúčové snímky a reálne stránky; v rovnakom spustení opäť využije jeden headless prehliadač alebo automatické okno Safari a uvoľní ho pri ukončení, chybe alebo po prijatí signálu prerušenia; predvolene používa headless obojmotor `both` (`chrome` + offscreen `webkit`), skutočné okno Safari sa spustí len pri explicitnom určení `--browser safari` alebo `all`; podporuje `WEBC_SAFARI_DRIVER=mcp` na volanie systémového ovládacieho programu MCP a `WEBC_SAFARI_DRIVER=tp` na samostatné overenie technickej predverzie; pri zlyhaní vráti nenulový stav
- Zdrojový kód offscreen ovládacieho programu `webkit` sa nachádza v `native/webkit/`; pri prvom spustení sa automaticky kompiluje pomocou `zig cc` (so zálohou `/usr/bin/clang`) a ukladá do keša v `.cache/webkit-runner`
- Ak automatizácia Safari nie je schválená, nástroj sa pokúsi len o neinteraktívne schválenie; pri chýbajúcich oprávniach alebo požiadavke na heslo okamžite vráti chybu

## Obmedzenia shaderov

- Používajte iba anglické identifikátory, desetiné reálne konštanty a komentáre na riadku; blokové komentáre spôsobia zlyhanie kompresie
- Zachovajte názvy vstupných bodov (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), názvy atribútov a zložky vektorov
- Po zmene pravidiel kompresie overte ekvivalenciu kompilácie aj obrazu pomocou `webc-3d check` a `webc-3d shot --diff`
