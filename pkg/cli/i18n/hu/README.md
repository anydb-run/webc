# @webc.site/cli

`webc` parancssori eszköz, amely a komponenseletváz-generálásért, a forrófrissítős hibakeresésért, a kétlépcsős önálló webkomponens-építésért, a Git-en és relatív útvonalú szoftlinkeken alapuló komponens-szinkronizálásért, a többnyelvi fordítás-összeállításért és a statikus bemutatóoldal-építésért felel.

A build szkript az `@webc.site/site` modulpakokon keresztül használja az oldali interfészt. A projektellenőrzési konfiguráció az `@webc.site/cli/knip.js` fájlból kerül importálásra.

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
# Első lépés: a ui/ könyvtár fordítása olvasható, relatív útvonalú, a szükséges külső függőségeket megőrző, letölthető komponensekké (dist/dl)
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

# A statikus oldal összeállítása és előnézeti megtekintése
webc site --preview
```

## Parancssori paraméterek

### Az oldal létrehozása

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Az `--local /path/to/webc` kapcsolóval kapcsolja össze a helyi eszközkészlettel. A komponensek ugyanabból a forráskódból szoftveres linkekkel kapcsolódnak; offline módban futtassa a `bun run add --no-pull` parancsot. Ha komponenslista és részoldalak szükségesek, adja hozzá az `ui` értéket az `--pages` kapcsolóhoz. Az új komponensek alapértelmezés szerint tervezetek; először a `webc dev Alert` paranccsal hibakereshet.

### `new <name>`

A kezdőbetű határozza meg a váz típusát. A meglévő könyvtárak nem írhatók felül.

- `webc new motionCurve` kis camelCase elnevezést használ, amely tiszta szkriptbelépési pontot (`_.js`) és kiadásra váró `i18n/<from>/README.md` fájlt hoz létre.
- `webc new Alert` nagy camelCase elnevezést használ, amely komponensbelépési pontot, stílusokat, dokumentációt, komponens-szójegyzetbejegyzést és önálló demót hoz létre.

- `<name>`: kötelező pozíciós paraméter, a komponens neve
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: forrásnyelv, alapértelmezés szerint a webhely `from` értékét használja, ha nincs beállítva, `zh`
- `--cat`: A `site/compGroup.js` fájlba írandó kategória név. Alapértelmezés szerint a kis kezdőbetűs eszközöket a `cat_js` kategóriába, a nagy kezdőbetűs komponenseket a `cat_ui` kategóriába sorolja. Az `.api` adapterek a velük azonos nevű komponensekhez tartoznak.

### `check`

A `webc check` és a commit hook megosztottan alkalmazza a stílusegység-ellenőrzést, a kódkonvenciókat, a komponensfüggőség-ellenőrzést, a szimlink-ellenőrzést és a Knip-ellenőrzést. A komponensbemutató oldal ellenőrzi, hogy a nyilvános komponensek és azok demo elemei nem támaszkodnak-e vázlatokra. Új komponens létrehozásakor és ellenőrzésekor egyaránt betölti a `site/compGroup.js` fájl `GROUP_LI` tömbjét; a megjegyzésekben szereplő nevek nem számítanak bejegyzésnek.

- A `import-cycle` felsorolja a statikus importok és újrakibocsátások által létrehozott zárt köröket. A dinamikus importok, a `require` hívások, valamint az eredeti szövegként vagy címen keresztül betöltött erőforrások nem vesznek részt az elemzésben.
- A `import-layer` jelez a rétegek közötti hivatkozásokat. A komponensek nem hivatkozhatnak az oldalra, a backendre vagy a build-eszközökre; az oldal nem hivatkozhat közvetlenül a backendre; a segédcsomagok nem hivatkozhatnak az oldali projektekre vagy a backendre. A dinamikus importokra is érvényesek ezek a határok.

A projekt gyökérkönyvtárában lévő `knip.config.js` a `@webc.site/cli/knip.js`-ből importálja a közös konfigurációt. A `siteKnip(import.meta.dirname)` regisztrálja a ténylegesen létező build belépési pontokat és az útvonalak által engedélyezett nézeteket. A Knip a `package.json`-ban lévő `bun test` alapján ismeri fel a teszteket. Csak a komponensmegjelenítés engedélyezése után sorolja a komponenseket és a demó belépési pontokat önálló modulokként. A segédfüggvényeknek továbbra is rendelkezniük kell tényleges hívóval.

### `dev [comp]`

Egyetlen komponens izolált hibakereséséhez vagy a bemutatóoldal fejlesztési szerverének indításához. Ha nincs megadva `--from` kapcsoló, az oldal forrásnyelve kerül felhasználásra; a független komponenskönyvtár alapértelmezésben a `zh` nyelvet használja.

- `[comp]`: opcionális komponensnév; elhagyás esetén az egész oldal bemutatószervere indul el
- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--site-dir`: a bemutatóoldal forráskönyvtára, alapértelmezés szerint `site`
- `--conf, -c`: Az oldalkonfigurációs fájl elérési útja; alapértelmezetten a `<site-dir>/site.nt` fájlt olvassa be.
- `--from`: forrásnyelv, alapértelmezés szerint a webhely `from` értékét használja, ha nincs beállítva, `zh`
- `--port`: a webes hibakeresés portja, alapértelmezett érték: `3000`
- `--host`: a figyelő gazdagép címe, alapértelmezés szerint `127.0.0.1`

### `dl`

A közzétételi állapotot a forrásnyelv szerinti `i18n/<from>/README.md` alapján állapítja meg. A `publish: false` beállítású komponensek nem kerülnek a letöltési csomagba. Ha egy nyilvános komponens közvetlenül vagy közvetetten tervezetre támaszkodik, a parancs a kimeneti könyvtár megtisztítása előtt hibát jelez, és felsorolja a függőségi láncot.

A közzétehető komponensek fordítása olvasható, a szükséges külső függőségeket megőrző, önálló ESM-könyvtárakká (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, valamint a megosztott futtatókörnyezethez tartozó `_/` és `manifest.json`).

- `--ui-dir`: a komponenskönyvtár gyökérkönyvtára, alapértelmezés szerint `ui`
- `--from`: forrásnyelv, alapértelmezés szerint a webhely `from` értékét használja, ha nincs beállítva, `zh`
- `--out`: a kimeneti könyvtár, alapértelmezés szerint `dist/dl`
- `--tran`: az `tran` inkrementális fordítás végrehajtása az építés előtt, alapértelmezés szerint `false`

### `pub`

A letöltési csomagot a `dl/manifest.json` fájlnevei és összefoglalói alapján olvassa be, a listán kívüli fájlokat figyelmen kívül hagyva. Hiányzó fájl, érvénytelen útvonal vagy eltérő összefoglaló esetén a folyamat megszakad. Kétfokozatú közzétételi csomagot hoz létre: a gyökérkönyvtárban egy tömörített `<Comp>.js` fájlt (beágyazott CSS-sel, az `svg/<hash>.js` fájlok deduplikált szétválasztásával, az egykomponensű könyvtár `i18n/<Comp>/<lang>.js` fájljaival), továbbá egy `dl/` alkönyvtárat.

- `--dl`: az első lépésű építés eredménykönyvtára, alapértelmezés szerint `dist/dl`
- `--out`: a közzétételi csomag kimeneti könyvtára, alapértelmezés szerint `dist/pub`
- `--name`: a generált `package.json` csomagneve, alapértelmezés szerint `@webc.site/ui`
- `--ver`: a csomag verziószámának megadása; elhagyás esetén a jelenlegi munkakönyvtár `package.json` fájlja kerül beolvasásra, vagy `0.1.0`-ra esik vissza

### `add [comp..]`

A gazdaprojekt szülőkönyvtárában automatikusan klónozza vagy gyorsított előretekeréssel lehúzza a `webc` tárolót (alapértelmezés: `../webc`), átvizsgálja a projekt forráskódját, a beállított stílusokat és az engedélyezett beépített nézeteket, majd a szükséges komponenseket és azok tranzitív függőségeit relatív útvonalú symlinkként a `site.nt` `ext` könyvtárába helyezi. A symlinkek tisztításakor ugyanazokat a belépési pontokat használja. Ha a munkaterületen nem commitolt módosítások vannak, kihagyja a lehúzást. A lehúzás hibája hibaüzenetet ad; a `--no-pull` kapcsolóval kifejezetten a helyi másolat választható.

- `[comp..]`: opcionális pozíciós argumentum; elhagyás esetén automatikusan lesvírli a projekt hivatkozásait, megadása esetén a megadott komponensekhez és transzitiv függőségeikhez hoz létre szoftlinkeket
- `--ext, --out`: célkönyvtár, felülírja a webhely `ext` értékét, ha nincs beállítva, `ext/webc`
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
- A `page` az egész `page/` könyvtárat az oldal gyökérkönyvtárába telepíti. A szervernek a `/zh/doc/dev` útvonalat a `/zh/doc/dev.html` fájlhoz kell leképeznie. Az oldalon belüli ugrások szükség szerint töltik be a JSON-adatokat. A 404-es oldal, az RSS, az oldaltérkép és az ikonok megmaradnak. A `/c/` komponenscsomag csak akkor jön létre, ha a komponensbemutató engedélyezve van, és vannak közzétehető komponensek.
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
- A `page` a `cdn_out` kapcsolóval külön erőforrás-kimeneti könyvtárat is megadhat. A kimeneti könyvtár a munkakönyvtárhoz viszonyítva kerül értelmezésre. Kizárólag erre a célra szánt könyvtárat használjon; a build sikeres befejezése után az egész könyvtár lecserélődik.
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

A hivatalos build a forrásnyelv leírása szerint szűri a helyi és külső komponenseket, a projekt gyökérkönyvtárának átvizsgálásakor szintén kizárja a vázlatokat. A vázlatkönyvtár kifejezett megadása hibát okoz. A fejlesztői szótár tartalmazhat vázlatokat, de nem tölthető fel. A parancs kimenetének nyelv- és fájlnév-leképezése.

- `--dir`: a beolvasandó könyvtárak tömbje, alapértelmezés szerint `['ui']`
- `--from`: forrásnyelv, alapértelmezés szerint a webhely `from` értékét használja, ha nincs beállítva, `zh`
- `--mode`: fordítási mód, támogatja a `prod`, `comp` és `dev` értéket, alapértelmezés: `prod`
- `--suffix`: a termelési csomagfájlok utótagja; üres karakterlásként beállítva csak a hash név kerül kimenetre, alapértelmezés szerint `.js`
- `--out`: helyi kimeneti könyvtár; fejlesztési módban alapértelmezésben `.cache/i18n`, egyéb módban pedig `dist/i18n`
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
