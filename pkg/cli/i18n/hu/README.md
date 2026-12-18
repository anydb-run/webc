# @webc.site/cli

A `webc` parancssori eszköz a komponenssablak-generálásért, a forrófrissítéses hibakeresésért, a kétlépcsős önálló webkomponens-építésért, a npm nélküli komponensletöltés és -telepítésért, a többnyelvű fordítási fordításért és a statikus bemutatóoldal-építésért felel.

Az egyes alparancsok egyúttal modulokként is exportálva vannak elérési úton, így Node- vagy Bun-forgatókönyvekben programozottan hívhatók meg.

## Telepítés

A globális parancssori eszköz telepítése (a [Bun](https://bun.sh/) előzetes telepítése szükséges):

```sh
bun i -g @webc.site/cli
```

## Használat

Egyetlen komponens vagy teljes bemutatóoldal létrehozása és előnézeti megtekintése:

```sh
# Komponens, stílusok, szövegbejegyzések és bemutatósablon generálása az ui/Alert alatt
webc new Alert

# A teljes könyvtár bemutatóoldalának fejlesztői szerverének indítása
webc dev

# Egyetlen komponens hibakereső szerverének indítása
webc dev Copy
```

A `webc add api` parancs futtatásával telepíti az oldalkérések, a CAPTCHA és a bejelentkező ugróablak alapértelmezett konfigurációját. Az inicializálásban részt vevő minden modul megőrzi a saját `default.js` fájlját; helyi módosítások után az ismételt telepítés megőrzi ezeket a változtatásokat. A `--force` használata felülírja a helyi módosításokat. Részletek: [Teljes oldal inicializálása](https://webc.site/zh/ui/api).

Két lépésben állít össze önálló komponenseket, majd letölti őket a célkönyvtárba.

```sh
# Első lépés: az ui/ könyvtár olvasható, relatív elérési utakat használó, nulla npm-függőségű letölthető komponenssé fordítása (dist/dl)
webc dl

# Második lépés: a dist/dl-ból tömörített, CDN/npm publikálásra szánt és online URL-importra alkalmas termékek generálása (dist/pub)
webc pub

# A Copy és függő komponenseinek letöltése az alapértelmezett npm CDN-ről a src/ui könyvtárba (a package.json módosítása nélkül)
webc add Copy

# Igény szerinti letöltés a megadott nyelvekhez, egyedi forrás vagy kimeneti könyvtár megadásával
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Bemutatóoldal vagy nyelvi csomag fordítása és építése:

```sh
# A .nt szintaxis ellenőrzése és a @i18n.site/sdk segítségével inkrementális fordítás végrehajtása
webc tran

# Kizárólag a nyelvi csomag fordítása a dist/i18n könyvtárba
webc i18n

# Önálló bemutatóoldal építése (egyszerben exportálja a /c/ online komponenscsomagot és a komponensenként lustán betöltött bemutatónyelvi csomagokat); helyi előnézet indítható
webc site --preview
```

## Parancssori paraméterek

### `new <name>`

A megadott komponenskönyvtárban tiszta függvényalapú komponenssablant generál, egyidejűleg létrehozza az `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` és `demo/i18n/<from>/_.nt` fájlokat.

- `<name>`: kötelező pozíciós paraméter, a komponens neve
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`

### `dev [comp]`

Egyetlen komponens izolált hibakeresési munkamenet vagy a bemutatóoldal fejlesztői szerverének elindítása.

- `[comp]`: opcionális komponensnév; elhagyás esetén az egész oldal bemutatószervere indul el
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--site-dir`: a bemutatóoldal forráskönyvtára, alapértelmezés szerint `site`
- `--conf, -c`: Az oldalkonfigurációs fájl elérési útja; alapértelmezetten a `<site-dir>/site.nt` fájlt olvassa be.
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--ext`: Az oldaltérkép útvivó fájlkiterjesztésének felülírása.
- `--port`: a webes hibakeresés portja, alapértelmezett érték: `3000`
- `--host`: a figyelő gazdagép címe, alapértelmezés szerint `127.0.0.1`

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
- `--from, --src`: A komponens forrása; támogatottak az npm-csomagnevek, a helyi könyvtárak és a távoli HTTP-címek; alapértelmezetten `@webc.site/ui`.
- `-o, --out`: a célkönyvtár, ahová az írás történik, alapértelmezés szerint `src/ui`
- `--lang`: a letöltendő nyelvek kódlistájának megadása (a visszaesési forrásnyelv mindig megmarad; elhagyás esetén minden elérhető nyelv letöltésre kerül)
- `--force`: helyben kézzel módosított fájlok esetén erőltetett felülírás, alapértelmezés szerint `false`

A többnyelvű komponensek relatív importtal hivatkoznak a `$i18n/_.js` függőségre. A `webc dl` lefordítja a komponens belépési pontját, a belépési pont által hivatkozott segéd JS-modulokat, valamint a `default.js` fájlban található `$i18n` makrókat. A `webc add` automatikusan telepíti ezt a modult; külön telepítéskor a `webc add '$i18n'` parancs használható, és a CDN-re közzététel után a megfelelő fájl neve `$i18n.js`.

### `site [mode]`

A `webc site app`, `webc site page` vagy `webc site s3` paranccsal választhatja ki a buildelési módot. Hiány esetén a `page` mód kerül használatra. A tárhelyen a `webc site` helyett a `bun site` parancs is használható.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- Az `app` mobil WebView-hez alkalmas. A belépési pont `#/zh/doc/dev` formátumú útvonalakat használ. Az oldaldatok, a demonstrációk, a bejegyzések és a kódfüggőségek egyetlen JS-fájlba csomagolva kerülni. A stílusok a csomagba ágyazva kerülnek be, és a rendszer betűkészleteit használják. Az üzleti interfészeket továbbra is az alkalmazás biztosítja.
- A `page` a teljes `page/` könyvtárat az oldal gyökérkönyvtárába telepíti. Minden útvonalhoz alapértelmezés szerint létrejön a megfelelő könyvtár `index.html` fájlja; a `/zh/doc/dev` elérési útvonalon az előre renderelt dokumentáció érhető el. Az oldalon belüli ugrások szükség szerint töltik be a JSON-fájlokat. A 404-es oldal, az RSS, az oldaltérkép, az ikonok és a `/c/` komponenscsomagok megmaradnak.
- Az `s3` először a `assets/` könyvtár objektumait a `mime.json` fájlban megadott Content-Type szerint feltölti egy különálló erőforrás-domainre, majd közzéteszi a `www/` könyvtárat. Az erőforrás-domainnek engedélyeznie kell a főoldalon keresztüli cross-origin olvasást, a főoldal Cookie-jainak hatóköréből pedig ki kell zárnia az erőforrás-domaint. Az HTML- és SEO-fájlok a főoldalon maradnak.

A közzétételi beállításokat írja a `site/site.nt` fájlba; a módváltáskor csak a mód nevét kell átadni.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Az `out` a három mód által használt közös kimeneti gyökérkönyvtár. Az `ui_dir` a komponenskönyvtár helyét, az `from` pedig a forrásnyelvet határozza meg.
- A `page.prefix` az erőforrások elérési útját határozza meg, alapértelmezés szerint `/a/`. `/static/` értékre módosításkor az erőforrások a `page/static/` könyvtárba is elkerülnek.
- Az `s3.prefix` mezőbe a különálló erőforrás-domain és elérési útvonalat kell megadni. Közzététel előtt cserélje le a példában szereplő domaint. Az `s3.extensionless` értékének `false`-re állításával a különböző fájltípusok eredeti kiterjesztései megmaradnak.
- Mindkét weboldalmódnál beállítható az `ext: .html` a lapok kiterjesztésének megtartásához, valamint a `cdn_out` a különálló erőforrás-kimeneti könyvtár megadásához. A kimeneti könyvtár a munkakönyvtárhoz képest kerül értelmezésre; buildelés során kiürítik, ezért használjon erre célzottan szánt könyvtárat.
- A legfelső szinten a `tran: true` érték beállításával buildelés előtt futtatható az inkrementális fordítás; alapértelmezésben ez ki van kapcsolva.

A `publish` a `site.nt` fájllal azonos könyvtárban található JS-beállítófájlt jelöl, amelyet buildelés során betöltenek. Az alábbi példa a Page módban a függőségek becsomagolását, az S3 módban pedig az `icode` meghatározott verziójának a jsDelivr-ről történő betöltését teszi lehetővé. Ha a Page is ugyanazt a leképezést használja, adja hozzá az exportált objekthez a `page: { importmap }` részt.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Az `importmap` kulcsai pontosan megegyezhetnek modulokkal, illetve `/`-val végződő csomag-előtagként az alútvonalaknak is megfelelnek. Az előtag-leképezések értékeinek szintén `/`-val kell végződniük. Leképezés hiányában a helyi függőségek csomagolása történik. Az App mindig becsomagolja a függőségeket.
- Alapértelmezésben csak lemezen kerülnek elhelyezésre a kimeneti fájlok. Buildelés közbeni feltöltéshez adja hozzá a JS-beállítás `s3` részéhez az `async upload(key, buf, mime)` függvényt. A `buf` tartalmát változatlanul írja a `prefix + key` által azonosított objektumba, a Content-Type-ot pedig `mime` értékre állítsa. A buildelő a feltöltés befejezésére vár; hiba esetén kivételt kell dobni. A visszaérték nem befolyásolja a nevezést.
- Az erőforrásnevek a végső tartalom hash-értékéből származnak. A buildelő először a hivatkozott fájlokat dolgozza fel, majd felülírja a hivatkozásokat és kiszámítja a felettes fájlok hash-értékét. Ha a darabok közötti hivatkozások kört alkotnak, a buildelés sikertelen lesz, és felsorolja a hivatkozási láncot.

```sh
webc site app
webc site page --preview
webc site s3
```

- A `--conf` vagy `-c` opcióval adható meg az oldali konfigurációs fájl; alapértelmezésben a `site/site.nt` fájl kerül betöltésre.
- A `--preview` opció a buildelés után elindítja az előnézeti szolgáltatást, amelynek figyelési címét a `preview.host` és a `preview.port` határozza meg.

### `i18n`

A könyvtár összes komponens-szövegelemének beolvasása, majd fejlesztői módú, komponensmodul-szerinti vagy termelési módú, tartalom-hash alapján összesített nyelvi csomagok fordítása.

- `--dir`: a beolvasandó könyvtárak tömbje, alapértelmezés szerint `['ui']`
- `--from`: a visszaesési forrásnyelv kódja, alapértelmezés szerint `zh`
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
- `--retry`: Egyes fájlok sikertelensége esetén az automatikus pótfordítási újrapróbálkozások köre, alapérték `3`

## Programozási interfészek

Az egyes alparancs-modulok a `@webc.site/cli/cmd/` könyvtárban találhatók. Az alapértelmezett exportált függvények opcióobjektumot vagy pozíciós paramétereket fogadnak; a paraméterek neve a megfelelő parancssori opció aluljárós formája.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` – létrehozza a komponens könyvtárát, és visszaadja annak abszolút elérési útját.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` – alapértelmezés szerint a `comp` üres, a `port` értéke `3000`, a `host` értéke `127.0.0.1`. `{ web, url }` tárgyat ad vissza; teljes webhelymódban a normalizált `conf` is része az eredménynek.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – alapértelmezett kimeneti könyvtár a `dist/dl`, `{ out_dir, comp_li, manifest }` tárgyat ad vissza.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – alapértelmezés szerint a `dist/dl` könyvtárból olvas, a `dist/pub` könyvtárba ír, a csomag neve `@webc.site/ui`, `{ out_dir, name, version, comp_li }` tárgyat ad vissza.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` – alapértelmezett forrás az `@webc.site/ui`, kimenet a `src/ui`. A `fetchFn` felülírhatja a hálózati kéréseket, a `cdn_li` pedig a CDN-kiszolgálók listáját határozza meg. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` tárgyat ad vissza.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` – alapértelmezés szerint a `['ui']` könyvtárat vizsgálja, `prod` módot használ, kimenet a `dist/i18n`. `{ manifest, lang_map, asset_li, diag_li }` tárgyat ad vissza.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ha a `clear` értéke igaz, `{ cleared }` tárgyat ad vissza; egyébként az SDK fordítási eredményét. Az `on_progress(ev)` haladási eseményeket fogad; az esemény mezői: `kind`, `done`, `total`, `hit`, `fail`, `out` és `msg`. A modul emellett exportálja a `progressRender(plain, out)` függvényt, amely a haladás megjelenítésére szolgáló visszahívást ad vissza.
- `cmd/site.js`: `site(cwd)` – a fordítási és a komponensközzétételi visszahívásokkal konfigurált webhely-építési feladatot ad vissza; további láncolt beállításokkal és a `build()` hívásával folytatható.

Az opciók alapértelmezett értékei az `@webc.site/cli/const.js` fájlban találhatók, többek között: `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` és `DEFAULT_RETRY`.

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

A `webc i18n --s3` parancs futtatásakor a [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) segítségével a tartalom hash-értéke alapján tölti fel a nyelvi csomagokat; a `--suffix` opció határozza meg, hogy kiterjesztéses vagy kiterjesztés nélküli objektumba kerülnek elhelyezésre.
