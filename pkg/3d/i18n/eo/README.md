# @webc.site/3d

Komandlinia ilio por WebC 3D-asetoj: WGSL-kompresilo, Rspack-ŝargilo kaj WebGPU-valida mezurtablo. Nulaj realtempaj dependecoj; la retumilo ne bezvas dekomprezi.

La antaŭrigardo de komponantoj kaj la konstruado de la retejo uzas komunan logikon por ŝanĝi la ŝadililojn. La enirejo por antaŭrigardo estas generata en la memoro, sen skribi provizoran skripton. La skripto uzas la ŝanĝilon per la defaŭlta eksporto `import pack from '@webc.site/3d'`.

## Installado kaj aŭtomata kompresado

Instalu kiel opcian developan dependecon:

```sh
bun i -D @webc.site/3d
```

Post instalado de `@webc.site/3d` en la projekto, `@webc.site/rsbuild` aŭtomate uzas `@webc.site/3d/loader.js` por kompresi ĉiujn `*.wgsl.js`-dosierojn dum la produktiga konstruo; retejoj, kiuj ne instalis la pakon, tute ne influatas.

## Komandlinio

- `webc-3d mesh <asetaĵa katalogo...>`：kontrolu la generitajn indicojn, segmentlimojn kaj la kongruecon de Safari, sen bezono malfermi retumilon
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: kompresas la ŝadilon kaj eldonas la bruta / gzip / Brotli-grandon kaj la komprezan proporcion
- `webc-3d check <shader.wgsl.js...>`：uzi `--browser chrome|webkit|safari|both|all` por elekti navigilon (defaŭlte `chrome`, `both` estas senkapula `chrome` kaj ekranfora `webkit`), samtempe kompili la minkomprimatan kaj komprimatan formon, kaj eliri per neliza stato se ekzistas eraroj aŭ avertoj
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：legi `bench.js` el la katalogo de havizoj kaj mezuri la volumon de la ŝadiloj, la tempon de la iniciado, kaj la daŭron de CPU kaj WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：laŭ `bench.js` ekporti ekranŝutojn de ĉiu fazo; se difinitas `--diff`, eldoni pikselan eraran statistikon
- `webc-3d preview <assetDir> [-p 3200]`: lanĉas realtempan antaŭvidan servon kun ŝanĝo inter hela kaj malhela fono kaj montraĵo de bildfrecvenco
- `webc-3d audit <target>`：kontroli konstruan katalogon aŭ retpaĝadreson; defaŭlte uzi senkapulan `chrome`, per `--browser webkit` uzi ekranforan WebKit sur macOS, per `--browser both` uzi senkapulajn du motorojn; per `--paths` difini paĝojn, per `--viewports` difini vidfenestrojn, per `--wait` difini la atendodaŭron en milisekundoj post pretiĝo; ĉefpaĝo kun sterea titolo kontrolu glifan kontraston post la konturado (retpaĝadresreĝimo ne povas kapti erarojn dum la frua fazo de ŝarĝo)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` rekte akceptas la komponanton, preterlasante la konstruadon de la retejo kaj la paĝan revizion. Se oni volas aparte rigardi la animacion, oni povas ruli `webc-3d preview ui/Captcha3d` kaj klaki sur la bildon por rekrei ĝin. La `bench.js` de la komponanto povas difini la altecon per `cssHeight`, kaj per `fixture()` generi ekzemplajn baitojn en Bun; la `poseMake(data)` de la retumilo ricevas tiun ekzemplon.
- `webc-3d verify <konstrua katalogo> <havizoj-katalogo...> -o <eligiga katalogo>`: antaŭ livero kontroli retojn, ŝadilojn, bazajn pruvojn, ŝlosilkuadrojn kaj realan retpaĝon; en la sama rondo reuzi unun senkapulan navigilon aŭ Safari-automatig-vindonton kaj liberigi ĝin je fino, eraro, aŭ interrompa signalo; defaŭlte uzi senkapulajn duajnulojn `both` (`chrome` + ekranfora `webkit`), lancigi realan Safari-vindonton nur kiam eksplicite difinitas `--browser safari` aŭ `all`, subteni `WEBC_SAFARI_DRIVER=mcp` por voki sisteman MCP-ŝofilon, `WEBC_SAFARI_DRIVER=tp` por indi pruvegi teknikan antaŭrigardon, kaj reveni per neliza stato ĉe fiasko
- ekranfora `webkit` ŝofila fontkodo situas en `native/webkit/`; je la unua ekziko aŭtomate uzi `zig cc` (kun reveno al `/usr/bin/clang`) por kompili kaj stoki en `.cache/webkit-runner`
- Kiam la Safari-automatigo ne estas aŭtorizita, la ilo provas nur seninteragan aŭtorigon; ĉe manko de permesoj aŭ kiam pasvorto estas postulata, rekte raportu eraron

## Ŝadilaj limoj

- Permesata estas nur anglaj identifikiloj, decimalaj komonaŭtaj konstantoj kaj liniaj komentoj; blokaj komentoj provocas malsukceson de la kompresado
- Konservu la enirajn nomojn (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), la atributajn nomojn kaj la vektorajn komponentojn
- Post modifo de la kompresaj reguloj, uzu `webc-3d check` kaj `webc-3d shot --diff` por validi la ekvivalence de kompilo kaj bildo
