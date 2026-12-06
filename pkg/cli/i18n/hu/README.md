# @webc.site/cli

A `webc` parancssori eszköz a komponenssablakok generálásáért, a forrófrissítéses hibakeresésért, a kétlépcsős önálló webkomponens-építésért, a nulla npm-függőségű komponensek letöltéséért és telepítéséért, a többnyelvű fordítások fordításáért, valamint a webes és Lynx-termelési csomagolásért felel.

Az egyes alparancsok egyúttal modulokként is exportálva vannak elérési úton, így Node- vagy Bun-forgatókönyvekben programozottan hívhatók meg.

## Telepítés

A globális parancssori eszköz telepítése (a [Bun](https://bun.sh/) előzetes telepítése szükséges):

```sh
bun i -g @webc.site/cli
```

## Használat

Egyetlen komponens vagy teljes bemutatóoldal létrehozása és előnézeti megtekintése:

```sh
# Komponens, stílusok, szövegelemek és előnézeti sablon generálása az ui/Alert alatt
webc new Alert

# A teljes könyvtár bemutatóoldalának fejlesztői szerverének indítása
webc dev

# Egyetlen komponens hibakereső szerverének indítása Lynx-csomagszolgáltatással és asztali konténerrel
webc dev Copy --lynx --desktop
```

Nulla npm-függőségű önálló komponensek kétlépcsős építése és letöltése a célkönyvtárba:

```sh
# Első lépés: az ui/ könyvtár olvasható, relatív elérési utakat használó, nulla npm-függőségű letölthető komponenssé fordítása (dist/dl)
webc dl

# Második lépés: a dist/dl-ból tömörített, CDN/npm publikálásra szánt és online URL-importra alkalmas termékek generálása (dist/pub)
webc pub

# A Copy és függő komponenseinek letöltése az alapértelmezett npm CDN-ről a src/ui könyvtárba (a package.json módosítása nélkül)
webc add Copy

# Igény szerinti letöltés a megadott nyelvekhez, egyedi forrás vagy kimeneti könyvtár megadásával
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

A teljes oldal vagy a kétplatformos alkalmazás fordítása és építése:

```sh
# A .nt szintaxis ellenőrzése és a @i18n.site/sdk segítségével inkrementális fordítás végrehajtása
webc tran

# Kizárólag a kétplatformos nyelvi csomagok fordítása a dist/i18n könyvtárba
webc i18n --target all

# A nyelvi csomagok fordítása és a webes valamint Lynx-termelési termékek építése
webc build --target all

# Önálló bemutatóoldal építése (a /c/ online komponenscsomagok egyidejű exportálásával), helyi előnézeti szolgáltatás indítható
webc site --preview
```

## Parancssori paraméterek

### `new <name>`

Tiszta funkcionális komponenssablák generálása a megadott komponenskönyvtárban.

- `<name>`: kötelező pozíciós paraméter, a komponens neve
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`

### `dev [comp]`

Egyetlen komponens vagy a teljes bemutatóoldal fejlesztői szerverének indítása.

- `[comp]`: opcionális komponensnév; elhagyás esetén az egész oldal bemutatószervere indul el
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--port`: a webes hibakeresés portja, alapértelmezés szerint `3000` (a Lynx-szolgáltatás a `port + 1` portot használ)
- `--host`: a figyelő gazdagép címe, alapértelmezés szerint `127.0.0.1`
- `--lynx`: a Lynx fordítófejlesztői szerver és a `/_webc_reload` automatikus frissítési csatorna egyidejű indítása, alapértelmezés szerint `false`
- `--desktop`: a Lynx-hibakeresés engedélyezése és az `desktop/lynxtron` asztali hibakereső gazdagép indítása, alapértelmezés szerint `false`

### `dl`

Első lépésű építés: a komponenskönyvtárak olvasható, nulla npm-függőségű, önálló ESM-könyvtárrá fordítása (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, a megosztott futtatókörnyezet `_/` könyvtár és a `manifest.json`).

- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--out`: a kimeneti könyvtár, alapértelmezés szerint `dist/dl`
- `--tran`: az `tran` inkrementális fordítás végrehajtása az építés előtt, alapértelmezés szerint `false`

### `pub`

Második lépésű építés: kizárólag a `dl` kimeneti könyvtár beolvasása, majd a gyökérkönyvtárban tömörített `<Comp>.js` (beágyazott CSS, az `svg/<hash>.js` fájlok deduplikálása és szétválasztása, az egykomponensű könyvtár `i18n/<Comp>/<lang>.js` fájlok), valamint a `dl/` alkönyvtárat tartalmazó kétrétegű közzétételi csomag generálása.

- `--dl`: az első lépésű építés eredménykönyvtára, alapértelmezés szerint `dist/dl`
- `--out`: a közzétételi csomag kimeneti könyvtára, alapértelmezés szerint `dist/pub`
- `--name`: a generált `package.json` csomagneve, alapértelmezés szerint `@webc.site/ui`
- `--ver`: a csomag verziószámának megadása; elhagyás esetén a jelenlegi munkakönyvtár `package.json` fájlja kerül beolvasásra, vagy `0.1.0`-ra esik vissza

### `add <comp..>`

Az első lépés `dl` termékeiből nulla npm-függőségű komponensek és közvetett függőségek letöltése a célkönyvtárba, a gazdagép `package.json` fájljának módosítása nélkül, a kimeneti könyvtárban a `cache.csv` fájl karbantartásával a helyben kézzel módosított fájlok védelme érdekében (helyi módosítás észlelésekor alapértelmezés szerint kihagyás, nem felülírás).

- `<comp..>`: kötelező pozíciós paraméter; támogatja a komponensneveket (`Copy`), a qualifikált csomag neveket (`@scope/pkg@ver/Comp`) és az online URL-eket
- `--from`: a komponens forrása; támogatja az npm-csomagokat, a helyi könyvtárakat és a távoli HTTP-címeket, alapértelmezés szerint `@webc.site/ui`
- `-o, --out`: a célkönyvtár, ahová az írás történik, alapértelmezés szerint `src/ui`
- `--lang`: a letöltendő nyelvek kódlistájának megadása (a visszaesési forrásnyelv mindig megmarad; elhagyás esetén minden elérhető nyelv letöltésre kerül)
- `--force`: helyben kézzel módosított fájlok esetén erőltetett felülírás, alapértelmezés szerint `false`

### `site`

Publikálásra alkalmas statikus komponensbemutató oldal építése; minden nyelven komponenslista JSON és Markdown-dokumentáció kimenet, a `/c/` alá rögzített önálló közzétételi csomagokkal (a `/c/dl/` alkönyvtárral együtt).

- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--site-dir`: a bemutatóoldal forráskönyvtára, alapértelmezés szerint `site`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--out`: a kimeneti könyvtár, alapértelmezés szerint `dist/site`
- `--suffix`: a tartalom-hash alapján elnevezett nyelvi csomagfájlok utótagja, alapértelmezés szerint `.js`
- `--s3`: a termelési nyelvi csomagok objektumtárolóba történő feltöltése a [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) használatával, alapértelmezés szerint `false`
- `--tran`: az `tran` inkrementális fordítás végrehajtása az építés előtt, alapértelmezés szerint `false`
- `--preview`: helyi HTTP-előnézeti szolgáltatás indítása az építés után (SPA-visszaeséssel), alapértelmezés szerint `false`
- `--port`: a helyi előnézet portja, alapértelmezés szerint `4173`
- `--host`: a helyi előnézet gazdagép-címe, alapértelmezés szerint `127.0.0.1`

### `i18n`

A könyvtár összes komponens-szövegelemének beolvasása, majd fejlesztői módú, komponensmodul-szerinti vagy termelési módú, tartalom-hash alapján összesített nyelvi csomagok fordítása.

- `--dir`: a beolvasandó könyvtárak tömbje, alapértelmezés szerint `['ui']`
- `--from`: a visszaesési forrásnyelv kódja, alapértelmezés szerint `zh`
- `--target`: a kompilációs cél; támogatja a `web`, a `lynx` és az `all` értékeket, alapértelmezés szerint `web`
- `--mode`: a kompilációs mód; támogatja a `prod` és a `dev` értékeket, alapértelmezés szerint `prod`
- `--suffix`: a termelési csomagfájlok utótagja; üres karakterlásként beállítva csak a hash név kerül kimenetre, alapértelmezés szerint `.js`
- `--out`: a helyi kimeneti könyvtár, alapértelmezés szerint `dist/i18n`
- `--s3`: a termelési nyelvi csomagok objektumtárolóba történő feltöltése, valamint a visszaérték URL-ek beírása a `lang_map`-ba, alapértelmezés szerint `false`
- `--tran`: a fordítás előtt az `tran` szövegelem-fordításának meghívása, alapértelmezés szerint `false`
- `--include-demo`: hogy a `demo` könyvtár szövegelemei is be legyenek vonva, alapértelmezés szerint `false`

### `tran`

Először a [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ellenőrizze az egyszintű `.nt` szintaxist és az interpolációs változókat, majd a [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) fordítsa a szövegelemeket és a dokumentációt.

- `--dir`: a fordítandó könyvtárak tömbje; ha üres, de létezik `i18n.nt` fájl, a konfigurációs fájl szabályai szerint hajtja végre
- `-c, --conf`: a feladatkonfigurációs fájl elérési útjának megadása
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `-t, --to`: a célnyelvek kódlistájának megadása; vesszővel elválasztott vagy ismételt paraméterezés is használható
- `--api-conf`: a modell-API konfigurációs fájljának elérési útja (alapértelmezés szerint az `I18N_API_CONF` változó vagy a rendszerkonfigurációs könyvtár `i18n.site/api.nt` fájlja kerül beolvasásra)
- `-j, --jobs`: a globális fordítási egyidejűség felső korlátja
- `--theirs`: Git-ütközési jelölések esetén a bejövő oldal verziójának előnyben részesítése, alapértelmezés szerint `false`
- `--purge`: a célkönyvtár fordítási gyorsítótárának törlése és kilépés fordítási interfész-kérés nélkül, alapértelmezés szerint `false`
- `--check`: az `.nt` struktúra ellenőrzése a fordítás előtt; az `--no-check` paraméterrel kihagyható, alapértelmezés szerint `true`
- `--plain`: a fordítási előrehaladás kényszerített soronkénti kimenete (alapértelmezésben a terminálban automatikusan frissülő előrehaladási sáv); alapértelmezés szerint `false`
- `--quiet`: a fordítási előrehaladás valós idejű kimenetének letiltása, alapértelmezés szerint `false`
- `--retry`：Az automatikusan újrapróbálkozások száma, ha egyes fájlok sikertelenül lettek lefordítva; alapértelmezés szerint `1`

### `build`

A termelési nyelvi csomagok fordításának, az `$i18n` absztrakt szintaxisfa-helyettesítésének és az Rsbuild kétplatformos építésének végrehajtása.

- `--entry`: a belépési fájl elérési útja; elhagyás esetén automatikusan megkeresi az első komponens alatti `demo/_.js` vagy `_.js` fájlt
- `--dir`: a szövegelemek beolvasásához használt könyvtárak tömbje, alapértelmezés szerint `['ui']`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--target`: az építés célja; támogatja a `web`, a `lynx` és az `all` értékeket, alapértelmezés szerint `web`
- `--suffix`: a termelési nyelvi csomagok utótagja, alapértelmezés szerint `.js`
- `--out`: a kimeneti gyökérkönyvtár, alapértelmezés szerint `dist`
- `--s3`: a nyelvi csomagok objektumtárolóba történő feltöltése, valamint az online URL-ek beillesztése a belépési konfigurációba, alapértelmezés szerint `false`
- `--tran`: az `tran` automatikus végrehajtása az építés előtt, alapértelmezés szerint `false`
- `--desktop`: a Lynx-termékek egyidejű építése, valamint a `main.lynx.bundle` fájl `desktop/lynxtron` könyvtárba történő másolása, alapértelmezés szerint `false`

## Konfigurációs fájlok

### Fordítási feladat konfiguráció `i18n.nt`

A `webc tran` futtatásakor `--dir` megadása nélkül a munkakönyvtárban az `i18n.nt` fájl keresése:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: a beolvasandó `i18n` könyvtárak elérési útjai vagy wildcard-minták
- `from`: a forrásnyelv kódja
- `to`: a célnyelvek kódlistája; elhagyás esetén minden támogatott nyelvre fordít

A modell-API konfiguráció `api.nt`, a szótár `i18n.term.nt` és a fordítási gyorsítótár mechanizmus a [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) által egységesen kezelt.

### Objektumtároló-feltöltési környezeti változók

A `--s3` engedélyezése esetén a [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) használatával tartalom-hash alapján tölti fel a nyelvi csomagokat; a `--suffix` értékétől függően kiterjesztéssel vagy kiterjesztés nélkül kerülnek rögzítésre az objektumok.
