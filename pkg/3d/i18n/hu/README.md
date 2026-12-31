# @webc.site/3d

WebC 3D-assetekhez szánt WGSL-tömörítő, Rspack-töltő és WebGPU-ellenőrzési benchmark parancssori eszköz. Nincs futásidejű függősége, a böngészőnek nem kell dekódolnia.

A komponens-előnézet és az oldalépítés közös shaderkompresszációs logikát használ. Az előnézeti belépési pontot memóriában hozzuk létre, ideiglenes szkriptet nem írunk. A szkript a kompresszort a `import pack from '@webc.site/3d'` névtelen exporton keresztül használja.

## Telepítés és automatikus tömörítés

Opcionális fejlesztési függőségként telepíthető:

```sh
bun i -D @webc.site/3d
```

Ha a projekt telepítette a `@webc.site/3d` csomagot, a `@webc.site/rsbuild` a gyártási összeállítás során automatikusan a `@webc.site/3d/loader.js` segítségével tömöríti az összes `*.wgsl.js` fájlt; az ezt a csomagot nem használó webhelyeket ez egyáltalán nem érinti.

## Parancssor

- `webc-3d mesh <erőforrás-könyvtár...>`: ellenőrzi a generált indexeket, a szegmentálási határokat és a Safari-kompatibilitást, böngésző nyitása nélkül
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: tömöríti a shaderprogramot, majd kiírja a nyers, gzip- és Brotli-tömörített méretet, valamint a tömörítési arányt
- `webc-3d check <shader.wgsl.js...>`: A(z) `--browser chrome|webkit|safari|both|all` kapcsolóval válassz ki böngészőt (alapértelmezett: `chrome`; a(z) `both` a headless `chrome` és a képernyő alatti `webkit` együttesét jelenti), egyben fordítja a kibontott és a tömörített változatot; hiba vagy figyelmeztetés esetén nem nulla kilépési kóddal tér vissza
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Olvassa be az asset-könyvtárból a(z) `bench.js` fájlt; mérje a shader méretét, az inicializálási idejét, valamint a CPU- és WebGPU-alkorot
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: A(z) `bench.js` alapján exportálja az egyes fázisok képernyőfotóit; `--diff` megadása esetén pixelszintű eltérési statisztikát készít
- `webc-3d preview <assetDir> [-p 3200]`: elindít egy valós idejű előnézeti szolgáltatást, amelyben váltogatható a világos és sötét háttér, valamint megjeleníthető a képkocka-másodperc érték
- `webc-3d audit <target>`: Ellenőriz egy build-könyvtárat vagy URL-t; alapértelmezett a headless `chrome`, a(z) `--browser webkit` opcióval macOS képernyő alatti WebKit futtatható, a(z) `--browser both` opcióval headless dual-engine; a(z) `--paths` opcióval oldalak, a(z) `--viewports` opcióval nézetek, a(z) `--wait` opcióval késleltetés (ms) adható meg; 3D-effektű című főoldalon a körvonalzást követően ellenőrzi a glifkontrasztot (URL módban a betöltés korai hibái nem rögzíthetők)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` közvetlenül ellenőrzi az összetevőt, kihagyva a webhely létrehozását és az oldal auditálását. Az animáció külön megtekintéséhez futtassa a `webc-3d preview ui/Captcha3d` parancsot, majd kattintson a képernyőn az újrajátszáshoz. Az összetevő `bench.js` fájlja a `cssHeight` segítségével határozhatja meg a magasságot, a `fixture()` pedig példánybájtokat generálhat Bun-ban; a böngésző `poseMake(data)` függvénye fogadja ezt a példányt.
- `webc-3d verify <build-könyvtár> <asset-könyvtár...> -o <kimenet-könyvtár>`: Átadás előtti ellenőrzés hálókról, shaderekről, benchmarkokról, kulcsképekről és valós oldalakról; egy körben egyetlen headless böngészőt vagy Safari-automatizálási ablakot rehasznál, és a befejezéskor, hibánál vagy megszakító jel esetén felszabadítja; alapértelmezett a headless dual-engine `both` (`chrome` + képernyő alatti `webkit`), valós Safari ablakot csak explicit `--browser safari` vagy `all` esetén nyit; támogatja a `WEBC_SAFARI_DRIVER=mcp` opciót a rendszer MCP-vezérlőjének meghívásához, a `WEBC_SAFARI_DRIVER=tp` opciót a technikai előnézet külön ellenőrzéséhez; hibánál nem nulla kilépési kóddal tér vissza
- A képernyő alatti `webkit` vezérlő forráskódja a(z) `native/webkit/` könyvtárban található; az első futáskor automatikusan a(z) `zig cc`-t használja (visszajárás: `/usr/bin/clang`) fordításhoz, és a `.cache/webkit-runner` könyvtárba tárolja
- Ha a Safari automatizálás nincs engedélyezve, az eszköz csak nem interaktív engedélyezést próbál; hiányzó jogosultság vagy jelszóigény esetén közvetlen hibát jelz

## Shaderprogram-korlátozások

- Csak angol azonosítók, tizedes lebegőpontos konstansok és sormegjegyzések használhatók; a blokkjegyzetek miatt a tömörítés meghiúsul
- Meg kell őrizni a belépési pontok nevét (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), az attribútumok nevét és a vektorok komponenseit
- A tömörítési szabályok módosítása után ellenőrizze a fordítási és a képi egyenértékűséget a `webc-3d check` és a `webc-3d shot --diff` parancsokkal
