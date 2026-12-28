# @webc.site/3d

Komandnokratcha orodje za stiskanje WGSL, Rspack nalagalnik in WebGPU validacijski benchmark za WebC 3D assete. Brez runtime odvisnosti – brskalnik ne potrebuje dekodiranja.

Komponentni predogled in gradnja spletnega mesta skupaj uporabljata logiko stiskanja shaderjev. Vstopna točka za predogled se ustvari v pomnilniku, brez pisanja začasnih skriptov. Skript uporablja stiskalnik prek privzetega izvoza `import pack from '@webc.site/3d'`.

## Namestitev in samodejno stiskanje

Namestite kot izbirno razvojno odvisnost:

```sh
bun i -D @webc.site/3d
```

Po namestitvi `@webc.site/3d` bo `@webc.site/rsbuild` v produkcijski zgradbi samodejno uporabil `@webc.site/3d/loader.js` za stiskanje vseh `*.wgsl.js` datotek; spletne strani, ki tega paketa niso namestile, niso prizadete.

## Komandna vrstica

- `webc-3d mesh <mapa sredstev...>`: Preverite generirane indekse, meje segmentov in združljivost z Safari, brez odpiranja brskalnika
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: stisnje shader in izpiše velikost v raw / gzip / Brotli ter razmerje stiskanja
- `webc-3d check <shader.wgsl.js...>`: s `--browser chrome|webkit|safari|both|all` izberete brskalnik (privzeto `chrome`, `both` pomeni headless `chrome` in odzonski `webkit`), hkrati prevede razširjeno in stisnjeno obliko ter ob napakah ali opozorilih konča z nelici končnim stanjem
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: prebere `bench.js` iz mape s sredstvi ter izmeri velikost sličastkov, čas začetne obdelave ter čas na CPU in WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: v skladu s `bench.js` izvozi posnetke posameznih faz; ob podani `--diff` izpiše statistiko pikselskih odstopanj
- `webc-3d preview <assetDir> [-p 3200]`: zažene realnočasovno predogledno storitev s preklapljanjem svetlega in temnega ozadja ter prikazom hitrosti okvirov
- `webc-3d audit <target>`: preveri gradbeno mapo ali URL; privzeto uporabi headless `chrome`, z `--browser webkit` poganja odzonski WebKit na macOS, z `--browser both` poganja headless dvojno jedro; s `--paths` določite strani, s `--viewports` določite vidna polja, s `--wait` določite čakanje v milisekundah po pripravljenosti; začetna stran s stereo naslovom po končanem obročevanju preveri kontrast glikov (v načinu URL ni mogoče ujeti napak v začetni fazi nalaganja)
- Komponento neposredno sprejmemo, pri tem pa preskočimo gradnjo spletnega mesta in revizijo strani. Če želite animacijo posamič prikazati, izvedite `webc-3d preview ui/Captcha3d`; s klikom na posnetek ga znova predvajate. V komponenti lahko `bench.js` s parametrom `cssHeight` določi višino, s funkcijo `fixture()` pa v okolju Bun generira vzorčne bajte, ki jih v brskalniku prevzame `poseMake(data)`.
- `webc-3d verify <gradbena mapa> <mape sredstev...> -o <izhodna mapa>`: pred izdajo preveri mreže, sličastke, benchmark, ključne sličke in prave strani; v isti tečaji ponovno uporabi eno headless brskalno ali avtomatizirano Safari okno in ga sprosti ob koncu, napaki ali prejemku prekinitvenega signala; privzeto uporabi headless dvojno jedro `both` (`chrome` + odzonski `webkit`), pravo Safari okno odpre samo pri izrecno podani `--browser safari` ali `all`, podpira klic sistemsko MCP pogonskega programa z `WEBC_SAFARI_DRIVER=mcp`, s `WEBC_SAFARI_DRIVER=tp` posamično preveri tehnično predogledno različico, ob neuspehu vrne nelici končno stanje
- Virna koda odzonskega pogonskega programa `webkit` je v `native/webkit/`; ob prvem zagonu samodejno uporabi `zig cc` (z nazaj `/usr/bin/clang`) za prevajanje in se shrani v `.cache/webkit-runner`
- Če samodejna uporaba Safari ni pooblaščena, orodje poskusi le neinteraktivno pooblašanje; ob pomanjkanju dovoljenj ali zahtevi za vnos gesla neposredno poroči o napaki

## Omejitve shaderjev

- Uporabljajte le angleške identifikatorje, decimalse konstante s plavajočo vejico in vrstične komentare; blokovni komentari povzročijo neuspeh stiskanja
- Ohranite imena vstopnih točk (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), imena lastnosti in komponente vektorjev
- Po spremembi pravil stiskanja uporabite `webc-3d check` in `webc-3d shot --diff` za preverjanje ekvivalence prevajanja in slike
