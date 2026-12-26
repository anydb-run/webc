# @webc.site/cli

`webc` parancssori eszköz, amely a komponenseletváz-generálásért, a forrófrissítős hibakeresésért, a kétlépcsős önálló webkomponens-építésért, a Git-en és relatív útvonalú szoftlinkeken alapuló komponens-szinkronizálásért, a többnyelvi fordítás-összeállításért és a statikus bemutatóoldal-építésért felel.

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

Kétlépcsős önálló komponens-építés, vagy a szülőkönyvtár `webc` tárából történő szoftlinkek szinkronizálása.

```sh
# Első lépés: az ui/ könyvtár olvasható, relatív elérési utakat használó, nulla npm-függőségű letölthető komponenssé fordítása (dist/dl)
webc dl

# Második lépés: a dist/dl-ból tömörített, CDN/npm publikálásra szánt és online URL-importra alkalmas termékek generálása (dist/pub)
webc pub

# A szülőkönyvtárban klónozza vagy frissíti a ../webc-t, lesvírli a projekt hivatkozásait, és szoftlinkeket hoz létre a komponensekhez és transzitiv függőségeikhez az ext/webc alatt
webc add

# Szoftlinkeket hoz létre egy adott komponenshez, vagy kihagyja a git pullt és a helyi tárat használja
webc add Copy --no-pull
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

A kezdőbetű határozza meg a váz típusát. A meglévő könyvtárak nem írhatók felül.

- `webc new motionCurve` kis camelCase elnevezést használ, amely tiszta szkriptbelépési pontot (`_.js`) és kiadásra váró `i18n/<from>/README.md` fájlt hoz létre.
- `webc new Alert` nagy camelCase elnevezést használ, amely komponensbelépési pontot, stílusokat, dokumentációt, komponens-szójegyzetbejegyzést és önálló demót hoz létre.

- `<name>`: kötelező pozíciós paraméter, a komponens neve
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
- `--cat`: a `site/compGroup.js`-be írandó kategórianév (lowerCamelCase, alapértelmezetten a `cat_js`-ba kerül)

### `check`

Egységesen lefuttatja a stílusmértékegység-ellenőrzést, a tárház statikus normakontrollját, az `ext/webc` szimbolikus link ellenőrzését (amennyiben meglévő, a szülőkönyvtárban lévő `../webc/ui` alapján) és a `knip`-et. Hiba esetén nem nulla kilépési kóddal tér ki.

### `dev [comp]`

Egyetlen komponens izolált hibakeresési munkamenet vagy a bemutatóoldal fejlesztői szerverének elindítása.

- `[comp]`: opcionális komponensnév; elhagyás esetén az egész oldal bemutatószervere indul el
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--site-dir`: a bemutatóoldal forráskönyvtára, alapértelmezés szerint `site`
- `--conf, -c`: Az oldalkonfigurációs fájl elérési útja; alapértelmezetten a `<site-dir>/site.nt` fájlt olvassa be.
- `--from`: a forrásnyelv kódja, alapértelmezés szerint `zh`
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

### `add [comp..]`

A gazdaprojekt szülőkönyvtárában automatikusan klónozza vagy fast-forward húzással frissíti a `webc` tárat (alapértelmezetten `../webc`), lesvírli a projekt forráskódját és a `site.nt`-ben engedélyezett beépített nézeteket, majd a szükséges komponenseket és transzitiv függőségeiket relatív útvonalú szoftlinkeken keresztül csatolja az `ext/webc` alá. Ha a munkaterületen el nem commitolt módosítások vannak, vagy offline a környezet, a helyi másolatot megtartja és továbbra is szoftlinkeket szinkronizál.

- `[comp..]`: opcionális pozíciós argumentum; elhagyás esetén automatikusan lesvírli a projekt hivatkozásait, megadása esetén a megadott komponensekhez és transzitiv függőségeikhez hoz létre szoftlinkeket
- `--ext, --out`: a célel-komponens-könyvtár, alapértelmezetten `ext/webc`
- `--from`: közvetlenül megadja a helyi `ui` könyvtárat, kihagyva a `git clone`-t és a `git pull`-t
- `--repo`: a `webc` klónolásakor használt Git-tár címe, alapértelmezetten `https://atomgit.com/anydb/webc.git`
- `--site-dir`: a beépített nézetek engedélyezésének lesvírlásához szolgáló oldalkonfigurációs és belépési könyvtár, alapértelmezetten `site`
- `--pull` / `--no-pull`: ha már létezik `webc` tár a szülőkönyvtárban, akkor fut-e `git pull`, alapértelmezetten `true`
- `--list`: felsorolja a meglévő szoftlinkeket és állapotukat
- `--check`: ellenőrzi a lógó, hibás vagy konfliktust okozó szoftlinkeket; hiba esetén nem nulla kimeneti kóddal
- `--prune`: Tisztítja azokat a szimbolikus linkeket, amelyekre a projekt forráskódja vagy az átadott függőségek már nem hivatkoznak.

A többnyelvű komponensek relatív importon keresztül függnek a `$i18n/_.js` fájlon. A `webc dl` fordítja a komponens belépési pontját, a belépési pont által hivatkozott segéd JS-modulokat, valamint a `default.js`-ben található `$i18n` makrókat. A `webc add` automatikusan beköti a modult és az átadott függőségeit; ha önállóan kívánja bekötni, a `webc add '$i18n'` parancsot használja. CDN-re közzététel után a `$i18n.js` felel meg.

### `site [mode]`

A `webc site app`, `webc site page` vagy `webc site s3` paranccsal választhatja ki a buildelési módot. Hiány esetén a `page` mód kerül használatra. A tárhelyen a `webc site` helyett a `bun site` parancs is használható.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- Az `app` mobil WebView-hez alkalmas. A belépési pont `#/zh/doc/dev` formátumú útvonalakat használ. Az oldaldatok, a demonstrációk, a bejegyzések és a kódfüggőségek egyetlen JS-fájlba csomagolva kerülni. A stílusok a csomagba ágyazva kerülnek be, és a rendszer betűkészleteit használják. Az üzleti interfészeket továbbra is az alkalmazás biztosítja.
- A `page` az egész `page/` mappát a webhely gyökérkönyvtárába telepíti. A szervernek a `/zh/doc/dev` elérési utat a `/zh/doc/dev.html` fájlra kell leképeznie. A webhelyen belüli ugrások a JSON-t igény szerint töltik be. Tartsa meg a 404-es oldalt, az RSS-t, az oldaltérképet, az ikonokat és a `/c/` komponenscsomagot.
- Az `s3` kizárólag memóriában épül fel. Az erőforrás-domen hash-olt erőforrásokat és a `<hash>.md` szövegét szolgáltatja, a fő weboldal pedig az oldalakat, indexeket és a sitemapot. Az erőforrás-doménnek engedélyeznie kell a fő oldal cross-origin olvasását. Az első oldal az `index.html`-t használja, a többi oldal közvetlenül az `zh`, `zh/doc/dev` stb. objektumkulcsokat. Az újított `/zh/` link 301-es átirányítással a `/zh`-ra mutat, a lekérdezési paraméterek megtartásával.

Mindkét online mód közzéteszi az [llms.txt](https://llmstxt.org/) fájlt és a `sitemap.xml` fájlt az oldal gyökérkönyvtárában. A modell a `/llms.txt` fájlból választ nyelvet, majd a `/zh/llms.txt` fájlban keresi meg a hozzá tartozó Markdown-szöveget. A keresőmotoroknak elegendő a `/sitemap.xml` fájlt beküldeniük, mivel az felsorolja az egyes nyelvekre bontott gzip-szeleteket. A `page` szövegének címe például `/zh/doc/dev.md` alakú, míg az `s3` szövegének címe az `s3.prefix` értékéből és a fájlnévből áll. Győződjön meg róla, hogy a szövegek nyilvánosan olvashatók.

Írja a közzétételi beállításokat a `site/site.nt` fájlba, ahol az `url` a szabványos címek és az indexben szereplő abszolút hivatkozások létrehozásához szolgál.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Az `out` a `page` és `app` kimeneti gyökérkönyvtárait adja meg. A `from` a lapok elemzése és fordítása során használt forrásnyelvet határozza meg.
- A `lang.default` a nyelv, amelyet a látogató nyelve nem egyezik meg esetén használ, alapértelmezetten `en`, de a webhely által támogatott nyelvek egyike kell legyen; a `lang.order` meghatározza a nyelvmenü prioritásrendjét.
- Ha egy közzétett oldal fordítása hiányzik, üres vagy tervezetként van megjelölve, az összeállítás egyszerre sorolja fel az összes hiányzó elemet, miközben megőrzi az előző közzétételi könyvtárat.
- A `page.prefix` az erőforrások elérési útját határozza meg, alapértelmezés szerint `/a/`. `/static/` értékre módosításkor az erőforrások a `page/static/` könyvtárba is elkerülnek.
- Az `s3.prefix` mezőbe a különálló erőforrás-domain és elérési útvonalat kell megadni. Közzététel előtt cserélje le a példában szereplő domaint. Az `s3.extensionless` értékének `false`-re állításával a különböző fájltípusok eredeti kiterjesztései megmaradnak.
- A `page` beállíthatja a `cdn_out`-ot egy különálló erőforrás-kimeneti könyvtár megadására. A kimeneti könyvtárak a munkakönyvtárhoz viszonyítva értelmeződnek; a build során törölve lesznek, ezért használjon szánt könyvtárat.
- A `tran: true` felső szintű beállítása lehetővé teszi az inkrementális fordítás futtatását a helyi build előtt. S3 módban csak a meglévő fordítások olvasását végzi.

`publish.js` és `site.nt` ugyanabban a könyvtárban található, és build-idején töltik be. Az alábbi példa lehetővé teszi, hogy a Page a függőségeket csomagolási módban kezelje, és az S3 a jsDelivr-ről töltse be a `lang` megadott verzióját. Ha a Page is ugyanazt a leképezést használja, adja hozzá a `page: { importmap }` elemet az exportált objektumba.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Az `importmap` kulcsai pontosan megegyezhetnek modulokkal, illetve `/`-val végződő csomag-előtagként az alútvonalaknak is megfelelnek. Az előtag-leképezések értékeinek szintén `/`-val kell végződniük. Leképezés hiányában a helyi függőségek csomagolása történik. Az App mindig becsomagolja a függőségeket.
- A `publish.js`-ben az `s3.publish(assets, pages)` hívás konfigurálása. A buildő a memória belsejében gyűjti a teljes nyilvántartást, és a publikálási visszahívás befejezését várja. Mindkét objektumcsoport útvonal kulccsal és `[Buffer, MIME típus]` értékekkel rendelkezik. Visszahívás hiányában csak buildelés történik.
- Az S3 nyelvenként generál és tömörít HTML-t. Az oldalak a rögzített `/B.js`-on keresztül töltik be a stílusokat, az import-térképet és az üzleti szkripteket. A többnyelvű hivatkozások a sitemap-be íródnak.
- Közzétételkor az objektum típusa szerint állítsa be a `Content-Type`-ot. Először töltse fel a hash-elt erőforrásokat. Az első csatlakozáskor először írja meg a `B.js` fájlt, majd a normál oldalakat és a kezdőlapot. A későbbi közzétételeknél a kezdőlap után váltson át a `B.js` fájlra. A `/B.js` útvonalhoz állítson be `Cache-Control: no-store` fejlécet, és kérje meg a CDN-t és a service workert, hogy hagyja ki a gyorsítótárazást.
- A `webc site s3 --preview` közvetlenül a memóriából biztosítja az oldalakat és a statikus erőforrásokat, kihagyva a publikálási visszahívást. A gyökérútvonaltól eltérően a végén ferdevonással záruló címek 301-es átirányítással mutatnak a ferdevas nélküli megfelelő címre, a lekérdezési paraméterek megőrzésével.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Alapértelmezetten a `comp` üres, a `port` értéke `3000`, a `host` értéke pedig `127.0.0.1`. `{ web, url }` értéket ad vissza; a teljes webhelyes módban a normalizált `conf` is szerepel.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – alapértelmezett kimeneti könyvtár a `dist/dl`, `{ out_dir, comp_li, manifest }` tárgyat ad vissza.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – alapértelmezés szerint a `dist/dl` könyvtárból olvas, a `dist/pub` könyvtárba ír, a csomag neve `@webc.site/ui`, `{ out_dir, name, version, comp_li }` tárgyat ad vissza.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` – klonálja vagy frissíti a szülőkönyvtár `webc` tárházát, és relatív úton szimbolikus linkekkel köti össze a komponenseket és az átadott függőségeket; `{ created, skipped, repo, action }`-t ad vissza. Emellett exportálja az `addCheck(cwd, ext_dir, from)` és az `addPrune(cwd, ext_dir, from, site_dir)` függvényeket, valamint a `ST_OK`, `ST_WRONG`, `ST_REAL` és `ST_BROKEN` állapotállandókat.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` – alapértelmezés szerint a `['ui']` könyvtárat vizsgálja, `prod` módot használ, kimenet a `dist/i18n`. `{ manifest, lang_map, asset_li, diag_li }` tárgyat ad vissza.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ha a `clear` értéke igaz, `{ cleared }` tárgyat ad vissza; egyébként az SDK fordítási eredményét. Az `on_progress(ev)` haladási eseményeket fogad; az esemény mezői: `kind`, `done`, `total`, `hit`, `fail`, `out` és `msg`. A modul emellett exportálja a `progressRender(plain, out)` függvényt, amely a haladás megjelenítésére szolgáló visszahívást ad vissza.
- `cmd/site.js`: `site(cwd)` – a fordítási és a komponensközzétételi visszahívásokkal konfigurált webhely-építési feladatot ad vissza; további láncolt beállításokkal és a `build()` hívásával folytatható.

A kapcsolók alapértelmezett értékei az `@webc.site/cli/const.js` fájlban központosítva találhatók, köztük a `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` és `DEFAULT_RETRY`.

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
