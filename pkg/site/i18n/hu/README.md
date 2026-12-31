# Oldalépítési interfész

Markdown-dokumentumokból és komponensbemutatókból többnyelvű statikus webhelyet vagy offline alkalmazást épít. Az online webhely előre renderelt oldalakat, igény szerinti betöltésű interaktív komponenseket, AI-modellek számára olvasható dokumentációs indexet és tömörített webhelytérképet kínál.

Importálja az `init` függvényt a `@webc.site/site` modulból, és adja át a projekt gyökérkönyvtárát. Minden `init(cwd)` hívás különálló feladatot hoz létre. Szükség szerint hívja meg a `setXxx` módszereket, majd hajtson végre `await job.build()` műveletet. Alapértelmezés szerint a `site/site.nt` fájlt olvassa be, és a `page` módot használja. Minden beállítási módszer az aktuális feladatot adja vissza, így a hívások láncolhatók.

## Használat

A bemutató a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) fájlból származik:

```js
import { init } from '@webc.site/site'

// Statikus oldal-kimenet építése fordítás és előzményírás nélkül
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Feladatmódszerek

### Bemenet és építési módok

- `init(cwd = process.cwd())` különálló építési feladatot hoz létre.
- `setConf(path)` megadja az oldalkonfigurációs fájlt; elhagyásakor a `site/site.nt` fájl kerül betöltésre.
- `setSiteDir(dir)` megadja az oldalkönyvtárat; alapértelmezés szerint `site`.
- A `setUiDir(dir)` megadja a komponenskönyvtárat; alapértelmezés szerint `ui`.
- `setFromLang(lang)` megadja a forrásnyelvet; elhagyásakor a konfiguráció `from` vagy `zh` mezője kerül felhasználásra.
- `setMode(mode)` kiválasztja a `page`, az `app` vagy az `s3` módot; alapértelmezés szerint `page`.
- A `setOut(dir)` beállítja a `page` és az `app` kimeneti gyökérkönyvtárát. A build során az azonos szintű ideiglenes könyvtárba ír, és csak a lapok, erőforrások és komponenscsomagok elkészülte után cseréli le a `<out>/<mode>` helyét. Az önálló erőforrás-könyvtárakat együtt váltja; váltási hiba esetén visszavonja a változtatást. Az S3 mód nem hoz létre, illetve nem töröl kimeneti könyvtárat.
- `setCacheDir(dir)` megadja a gyorsítótár gyökérkönyvtárát; alapértelmezés szerint `.cache/webc-site`.
- `setImportmap(enable = true)` meghatározza, hogy használhatók-e a konfiguráció importleképezései; alapértelmezés szerint engedélyezve.
- `setExtensionless(enable)` meghatározza, hogy elhagyhatók-e a statikus erőforrások kiterjesztései; elhagyásakor a konfiguráció értéke kerül felhasználásra, `s3` esetén pedig alapértelmezés szerint elhagyhatók.
- `setTran(enable)` meghatározza, hogy az összeállítás előtt meghívásra kerüljön-e a fordítási visszahívás. Az S3 mód alapértelmezés szerint kihagyja a fordítást, míg a többi mód a konfiguráció `tran` beállítását olvassa be.
- `setWriteHistory(enable = true)` meghatározza, hogy írja-e a rendszer az oldalak előzményeit. Az S3 mód mindig csak olvasható előzményeket használ.

### Statikus erőforrások

- `setCdnOut(dir)` beállítja a helyi összeállítás erőforrás-kimeneti mappáját.
- `setCdnPrefix(prefix)` beállítja az erőforrás-címek prefixét, amelyhez szükség esetén szálca kerül hozzá.
- `setSuffix(suffix)` megad egy egységes kiterjesztést; a `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` és `setBinSuffix` módszerek külön-külön felülírják az adott erőforrástípus beállítását.
- `setEmit(emit)` egyéni módon szabályozza a statikus erőforrások írását. A visszahívás `(buf, kind, ext, hash)` paramétereket kap, és visszaadja az erőforrás kulcsát. A Markdown-kulcsoknak meg kell őrizniük a `.md` kiterjesztést.
- `setS3Hooks(false)` átadja a külső publikálnak a két objektumcsoportot, kihagyva a konfigurációban megadott közzétételi visszahívásokat.
- `setConcurrency(n = 16)` korlátozza a testreszabott erőforrás-író visszahívások párhuzamosságát. A beépített memória- és lemezírási műveletek közvetlenül futnak.

### Előnézet és visszahívások

- `setPreview(enable)` helyi előnézeti szolgáltatást indít az építés után.
- `setHost(host)` és `setPort(port)` megadja az előnézeti szolgáltatás figyelési címét és portját; elhagyásakor a konfiguráció `preview.host` és `preview.port` mezői kerülnek felhasználásra.
- `setTranslate(translate)` fordítási függvényt regisztrál. A fordítás engedélyezése esetén az építés előtt meghívásra kerül a `translate(conf)` függvény.
- A `setPublish(publish)` regisztrálja a komponensközlési függvényt. A `publish(conf, comp_li, version, dict_map)` hívás csak akkor történik meg, ha a `page` komponensnézetet használ, és vannak éles komponensei. A jelenlegi feladat `conf.out_dir` értékét kell megadni. A `dict_map` a komponenskönyvtár szerint szolgáltatja a már feloldott szótárakat.

## Külső közzététel

Az `@webc.site/site` modulból importáljuk a `release` függvényt. A `const [url, compile] = release(cwd)` kifejezéssel olvassuk be az oldal címederét, majd az erőforrás-domain egyeztetése után hívjuk meg az `await compile(cdn_prefix, progress)` utasítást. Az opcionális `progress` paraméter egy fázisnevet és egy számszámot fogad el.

Mindkét lépés ugyanazt az egyetlen alkalommal beolvasott `site.nt` fájlt használja. A buildelő `[assets, pages, lang_li]` tömböt ad vissza; a feltöltést a hívó fél végzi el, elhagyva az oldal publikálási visszajelzését.

## Építési eredmény

Az útvonalak, a demók és a szótárak ugyanazt a publikálási határt használják. Bemutatóoldalak a hivatalos komponensekből és az oldal belépési pontjából szkennelnek; az üzleti oldalak csak az oldal belső hivatkozásai mentén gyűjtik a komponenseket. Vázlat közvetlen vagy közvetett hivatkozásakor a függőségi láncot jelezzük. A szerveroldali renderelés és a komponenselosztás ugyanazokat a szótárakat használja. A termelési build közvetlenül a belépési forráskódot adja a csomagolónak, és a belépési pont függőségi grafjából olvassa a szkripteket és stílusokat. Kizárólag a fejlesztői szolgáltatás és a `webc gen` ír az `site/.gen` könyvtárba.

A `page` és az `s3` ugyanazt az ikongenerálási, statikusfájl-generálási és szolgáltatási-szál-szkript-generálási folyamatot használja. A statikus fájlokat a konfigurációban szereplő stílusokkal együtt ellenőrizzük; a vázlat erőforrásaira mutató szoftlink megszakítja a buildet. A lemezen futó build közvetlenül másolja a hagyományos statikus fájlokat; a generált ikonok kizárólag a kimeneti könyvtárba kerülnek. A `page` komponenscsomagja közvetlenül feldolgozza a memóriában tárolt letöltési listát és fájlokat. A szokványos üzleti oldalak nem generálnak komponenskönyvtárat vagy demobelépési pontot. Az `app` nyelvenként sorozosítja az oldadatokat, majd a csomagolás befejezése után paraméterként írja be az adatokat az offline szkriptbe, hogy a csomagolónak ne kelljen az egész oldal adatait elemnie.

`await job.build()` az aktuális építés összesítését adja vissza:

- `mode`: az aktuális építési mód.
- A `page` és az `app` az `out_dir` és a `cdn_out_dir` értéeket adja vissza.
- S3 módban a visszatérített érték `s3: [assets, pages]`. A két tömb rendre a különálló erőforrás-domainhez és a főoldalhoz tartozik; az objektumkulcsok `[Buffer, MIME-típus, teljes ellenőrzőösszeg?]` formátumban tárolják az adatokat. A beépített erőforrás-író a teljes ellenőrzőösszeget is biztosítja a publikáló újboli felhasználásához; az oldalak és az egyedi írók eredményeinek ellenőrzőösszegét a publikáló számítja ki. A kezdőoldal kulcsa `index.html`; a nyelvi kezdőoldalak és dokumentációk kulcsai `zh`, illetve `zh/doc/dev` formátumúak, típusuk `text/html; charset=utf-8`.
- `comp_li`: az építésben részt vevő komponensek névlistája.
- `lang_li`：Az oldal nyelveinek listája a nyelvi menü sorrendjében.
- `route_li`: az oldalak kimeneti elérési útjainak listája, a nyelvi prefixek nélkül.
- `lang_hash_li`: az egyes nyelvekhez tartozó `[i18n_hash, data_hash]` erőforrás-összegzések listája.
- A `cdn_prefix` a szkriptek, adatok, szótárak és betűtípusok közös erőforrás-cím-előtagja.
- `font_math_key`: a képleteket tartalmazó oldalakhoz használt matematikai betűtípus elérési útja; képlet nélküli oldalak esetén üres karakterlánc.
- `emit_cnt` és `dedup_cnt`: az írt, illetve deduplikált erőforrások száma.
- `page_count`: a szabványosított oldalak száma, a nyelvi másolatok és az átirányító oldalak nélkül.
- `any_math`: vannak-e olyan oldalak, amelyekhez matematikai betűtípus betöltése szükséges.
- `favicon_generated`: az oldali ikon az aktuális építéskor került-e újra létrehozásra.
- Az előnézet engedélyezésekor további `url` és `server` értékek kerülnek visszaadásra; a szolgáltatás a `server.stop()` hívással zárható le.

## Oldalkonfiguráció

Az alapértelmezett konfiguráció a `site/site.nt` fájlból származik. Alapmezők:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` az oldal gyökércíme; a `name` és az `author` az oldalak metaadataihoz szolgál.
- A `from` megadja a forrásnyelvet. A buildelő az adott nyelv könyvtárából keresi az oldalakat, elolvassa a közzétételi állapotot, és rögzíti az eredeti szöveg módosítási idejét.
- A `lang.default` megadja azt a nyelvet, amelyet a rendszer akkor alkalmaz, ha a látogató nyelvi beállítása nem egyezik meg a helyszín nyelveivel; az alapérték `en`, és kötelezően szerepelnie kell a helyszín nyelvi listájában. Amikor nyelvi előtag nélküli oldalt nyit meg a felhasználó, a rendszer először a korábban mentett választást, majd a böngésző nyelvét hasonlítja össze, végül a `lang.default` értékét használja.
- A `lang.order` a lista sorrendje szerint határozza meg a kiemelt nyelveket. A fenti példában az angol és az egyszerűsített kínai kerül kiemelt helyre; egy nyelvet csak egyszer lehet megadni, a nem engedélyezett nyelveket a rendszer kihagyja.
- A többi nyelv a beépített sorrendben jelenik meg, a testreszabott nyelvek pedig kód alapján utolsó helyre kerülnek. Ha elhagyják a `lang.order` mezőt, minden nyelv a beépített sorrendt követi. A build-szoftver közvetlenül a rendezett `LANG_LI` elemet állítja elő; a sorrend nem befolyásolja a `lang.default` értékét.
- Az `out` megadja a kimeneti gyökérkönyvtárat.
- `li` A felső menü külső hivatkozásainak beállítása írássorrendben. A kulcsnevek kisbetűvel kezdődnek, és kisbetűket, számokat, kötőjeleket, valamint aláhúzásjeleket tartalmazhatnak; ezek a [LinkMenu](https://webc.site/zh/ui/LinkMenu) ikonosztálynevének felelnek meg. Az érték egy teljes HTTP- vagy HTTPS-cím. Üresen hagyva a bejegyzés elrejtésre kerül, egyetlen elem esetén pedig a hivatkozás közvetlenül megnyílik.
- A sablonok, szótárak, belépési pontok és előzmények rendre a webhelykönyvtár `pug/`, `i18n/`, `entry/` almappáiban, illetve a `history.csv` fájlban találhatók.
- `doc_comp` megadja a Markdown-dokumentumokhoz használt komponenseket; alapértelmezés szerint `Code`, `H1`, `Md` és `O`.
- `css` a globális stíluslapok listája; az `app` mód figyelmen kívül hagyja.
- A `math.font` a képleteket tartalmazó oldalak betöltésekor használt betűtípus-stíluslapot jelöli, az `md` pedig a dokumentumhivatkozások, a tartalomjegyzék és a képek alapcímét, valamint a külső hivatkozások új ablakban megnyitásának viselkedését szabályozza.
- A `favicon` az oldalikon forrásfájlját, háttérszínét, kitöltését, nevét és témaszínét szabályozza; az `app` módban nem készül ikon.
- A `preview.host` és a `preview.port` az előnézeti szolgáltatás alapértelmezett értékei.
- Alapértelmezett esetben a 404-es oldalt a beépített `pug/404.pug` és a `view/http404.js` adja; ezeket felülírhatja a helyi `site/pug/404.pug` vagy a `site/view/http404.js` fájl, továbbá a `site.nt`-ben a `not_found: false` beállítással a funkció le is tiltogatható.

### Célkonfiguráció és közzététel

A `page`, `app` és `s3` szekciók mindegyike a megfelelő mód konfigurációját felülírja. A szitetábla `publish.js` fájlja alapértelmezetten egy `{ page, app, s3 }` objektumot exportál, amelyet az adott célkonfigurációba von össze.

- A `prefix` a statikus erőforrások címének előtagját állítja be; a `page` alapértelmezett értéke `/a/`, az `s3` esetében pedig olyan címet kell megadni, amely eltérő forrású, mint az oldal.
- A `cdn_out` beállítja a helyi erőforrás-mappát, amelyet csak a helyi kimenet használ. A `suffix` az erőforrások kiterjesztését határozza meg. A Markdown mindig megőrzi a `.md` kiterjesztést.
- Az `extensionless` szabályozza, hogy elhagyásra kerülnek-e az erőforrások utótagjai.
- Az `importmap` a külső függőségek leképezését állítja be. Mind a névnek, mind a címnek vagy `/`-rel kell végződnie, vagy egyik sem végződhet `/`-re. Az `app` módban minden függőséget előre be kell csomagolni; az importleképezés nem hagyható meg.
- A `publish.js` fájlban konfigurálja az `s3.publish(assets, pages)` hívást. A buildelő a memóriában összegyűjti a teljes listát, majd megvárja, hogy a közzétételi visszahívások befejeződjenek. Mindkét objektumcsoportban az útvonal szolgál kulcsként, az érték pedig `[Buffer, MIME-típus]`. Visszahívás konfigurálása nélkül csak a build fut.
- Az S3 nyelvenként generál és tömörít HTML-t. A többnyelvű hivatkozásokat a webhelytérképbe írja.
- Az első képernyő grafikáját a [wait.svg](../../src/svg/wait.svg) fájlban tartjuk karban. Összeállításkor egyetlen SVG-t inline-olunk, a `.W:before` és a `.W:after` ugyanazzal a `data:` címmel működik, így nem szükséges külön képkérést küldeni. A két gyűrű különböző sebességgel forog, ami folyós hatást kelt a belső szélén. A grafika módosítása mindazon HTML-t megváltoztatja, amely használja.
- A rögzített belépőpont, a `/B.js` először regisztrálja az import-térképet, majd párhuzamosan betölti a stílusokat és a modul-szkripteket. Minden kérés befejeződése után eltávolítja a `W` osztályt a `body`-ról. Ha a rendszerbeállítások csökkentett mozgáseffektust állítanak be, a grafika álló marad; szkriptek letiltása esetén közvetlenül a statikus szöveg jelenik meg.
- Kiadáskor objektumtípus szerint állítsa be a `Content-Type`-t. Először töltse fel a hash-elt erőforrásokat. Az első integráláskor először a `B.js`-t írja, majd a rendes oldalakat és a főoldalt. A későbbi kiadásoknál a főoldal után váltsa a `B.js`-t. A `/B.js`-hez állítsa be a `Cache-Control: no-store` fejlécbeli értéket, és a CDN és a service worker ne használjon cache-t.
- A `webc site s3 --preview` közvetlenül a memóriából szolgáltatja az oldalakat és a statikus erőforrásokat, kihagyva a közzétételi visszahívásokat. A gyökérútvonal kivételével a végperjellel záruló címeket 301-es átirányítással a végperjel nélküli címre irányítja, megtartva a lekérdezési paramétereket.

### Navigáció és útvonalak

A webhelyen belüli navigáció az útvonal alapján meghatározza a szükséges oldalsávot; a fő tartalom és az oldalsáv párhuzamosan kerül betöltésre. Ugyanahhoz a címhez tartozó oldalsáv- és keresőkérések megosztják a folyamatban lévő kérést, és csak akkor szünetel az, amikor az utolsó olvasó is eltávozik. Az offline alkalmazások közvetlenül a beágyazott adatokat olvassák be.

A `nav` és a `route` mindkettő az `out` kimeneti útvonalat használja kulcsként; a `nav` bejegyzései írásbeli sorrendben jelennek meg a felső sávban, a kiemelt egyezés az `out` statikus előtagját veszi alapul (pl. `doc/{path}` egyezik a `doc`-kal és a `doc/*`-val). A placeholder-eket tartalmazó `nav` bejegyzéshez kötelező explicit `href`-t megadni (pl. `href: doc`).

Az egyes bejegyzésekhez támogatott mezők:

- `i18n`: csak a `nav` használja, a megfelelő fordítási kulcs, alapértelmezetten az `out` értékét veszi.
- `href`: csak a `nav` használja, a navigációs cél kimeneti útvonala, alapértelmezetten az `out` értékét veszi.
- `src`: forrásfájl-sablon, támogatja a `{lang}`, `{name}` és `{path}` placeholder-eket. Elhagyás esetén kizárólag kimenetet tartalmazó virtuális lapnak tekintik.
- `view`: a rendereléshez használt nézet neve, alapértelmezés szerint `doc`.
- `ignore`: az figyelmen kívül hagyandó fájlok vagy relatív elérési utak listája.
- `rss`: ha `true` értékre állítjuk, az alapértelmezett RSS kerül hozzáadásra; csatorna név is megadható.
- `back`: vissza-navigációs cél, tartalmazza az `out`-ot, az `i18n` fordítási kulcsot és a `mode`-t (`all` vagy `mob`).
- `href_base`, `dir_base`, `img_base`: felülírja a dokumentumhivatkozások, a tartalomjegyzék és a képek alapcímét.
- `ext_blank`: felülírja, hogy a külső hivatkozások új ablakban nyílnak-e meg.

A dokumentum-útválasztás egységesen a `doc/{path}` és az `href: doc` használata:

- A `README.md` a könyvtár-útvonalba kerül (a gyökérkönyvtár `README.md`-je `doc`-ra, a `<dir>/README.md` pedig `doc/<dir>`-re).
- Ha a webhely definiál egy `{lang}`-t tartalmazó `doc/*` útvonalat, akkor a `<doc_root>/index.nt` fájlban kötelező a nem üres oldalsáv-sorrend megadása (sík lista vagy egymásba ágyazott leképezés, a bejegyzések `.md` végződése elhagyható). Hiánya vagy üressége esetén a build azonnal leáll.
- Ha az `index.nt` elhagyja a `README`-t, a dokumentum kezdőlapja `doc` továbbra is az első helyen marad; a nem felsorolt lapok útvonal-alapú ábécé sorrendben kerülnek a végére.
- Ha egy alkönyvtárban lévő `name.md` a frontmatter eltávolítása után egyetlen első szintű címet tartalmaz (`# Cím`), akkor az adott könyvtár csoportcímkéjeként szolgál, és nem generál saját lapot; hiányzó fordítás esetén a forrásnyelvi címre kerül vissza. Testes tartalmú `name.md` továbbra is szokásos lapként kezelendő.

A oldalak az útvonal alapján stabil sorrendben rendezve vannak; azonos kimenet esetén csak az első egyező forrás marad meg.

- Közzétételkor a forrásfájlcímzetében szereplő `publish: false` kizárja az adott útvonalat, komponenseket, szótárakat és többnyelvű indexeket. Ha egy nyilvános komponens vagy annak bemutatója közvetlenül vagy közvetetten hivatkozik egy tervezetre, a build felsorolja a függőségi láncot, majd leáll.
- Ha egy közzetett oldal fordítása hiányzik, üres, vagy külön tervezetként van megjelölve, a build összesíti a hibákat, és megőrzi az eredeti közzétételi könyvtárat. A szótárakból hiányzó szavak szintén megakadályozzák a közzétételt.
- Fejlesztői mód (`webc dev`): a `publish: false` jelölésű oldalak és komponensek továbbra is megjelenítik az ismertetőt, a szövegrészt és a demót, a kártyán és a címen „Nem publikált" jelzéssel, de nem jelennek meg a `llms.txt`, `sitemap.xml` és az RSS-ben. A hiányzó fordítások nem befolyásolják a meglévő nyelvek böngészését; a nem fordított dokumentumok vagy blognyelvi útvonalak elérésekor 404-et ad vissza.

## Többnyelvű index

A `site.nt` fájlban állítsa be az `url` értékét a hivatalos webhely teljes címére, például `https://webc.site`. A `page` és az `s3` is közzéteszi a nyelvindexet és az oldaltérképet a fő webhelyen. A fejlesztési szerver a `page` útvonalait használja. Az offline alkalmazás csak az `index.html` és az `app.js` fájlokat állítja elő.

- A `/llms.txt` nyelvenként sorolja fel az indexbelépőpontokat; az alapértelmezett böngészői nyelv a legelső helyen szerepel.
- A `/zh/llms.txt` dokumentumok, blogbejegyzések és komponensek szerint csoportosítva tartalmazza a címeket, rövid ismertetőket és Markdown-címeket. Más nyelveknél a `zh` helyébe az adott nyelvkódot kell írni.
- A `/sitemap.xml` a keresőmotoroknak nyújtott teljes index. Minden nyelvhez egy `/zh/sitemap.xml.gz` típusú fájlból indulnak ki; ha az URL-ek száma meghaladja az 50 000-at, vagy a kicsomagolt méret eléri az 50 MiB-et, további részeket, mint a `sitemap-2.xml.gz`, generálnak. Telepítéskor a gzip-fájlokat változatlanul kell szolgáltatni, hogy ne kerüljön sor ismételt tömörítésre.
- Minden sitetérkép-rekord csak a kanonikus webcímet tartalmazza, valamint felsorolja a rendelkezésre álló fordításokat és a `lang.default`-ra mutató `x-default` mezőt. Ha a forrásnyelvi változathoz módosítási előzmények tartoznak, a rendszer kiírja a `lastmod` mezőt. A fordítások nem rendelkeznek önálló módosítási előzménnyel, ezért ez a mező elmarad.

### Markdown-tartalom

Csak az olyan oldalak exportálják a tartalmat, amelyekhez tartozik forrásfájl. A buildelés eltávolítja a fejléc metaadatait, a tárolófájlok és a képek pedig újrahasználják az `md` alapcímét.

- A `page` közvetlenül biztosít olyan fájlokat, mint a `/zh/index.md` és a `/zh/doc/dev.md`. A tartalmak ezen útvonalakon keresztül hivatkozhatnak egymásra.
- Az S3 mód a törzsszöveget egy erőforráskollekcióba helyezi, `<hash>.md` kulcsnévvel és `text/markdown; charset=utf-8` típussal. A buildelő előbb meghatározza a törzsszöveg címét, majd létrehozza az erre hivatkozó oldalakat és az indexet.
- Az `s3` módban a tartalmokon belüli dokumentumhivatkozások a megfelelő nyelv weboldalaira mutatnak, így a dokumentumok fájlnevei nem függnek egymástól. A weboldal a Markdown aktuális verziójának címét biztosítja.

Az első nézet és a későbbi navigációk nézetazonosító alapján megosztják a modulbetöltési feladatokat. Cikkváltás esetén a már betöltött nézetkódot újrahasznosítják, a lap tartalmát és a beágyazási állapotot pedig továbbra is az aktuális oldal kezeli. Sikertelen betöltés esetén a következő navigáció újból kéri a modult.

A weboldalak a `rel="describedby"` attribútummal hivatkoznak a nyelvi indexre, a `rel="alternate" type="text/markdown"` attribútummal pedig a törzsszövegre. Oldal- vagy nyelvváltáskor a kanonikus cím, a nyelvi kölcsönös hivatkozások, a megosztási összefoglaló és a strukturált adatok együttesen frissülnek. A 404-es oldalt `noindex` jelzéssel látják el.

Formátumreferenciák: [llms.txt-javaslat](https://llmstxt.org/), [webhelytérkép-protokoll](https://www.sitemaps.org/protocol.html) és [Google útmutatója többnyelvű weboldalakhoz](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Nyilvános fájlok

A projekt gyökérkönyvtárának `public/` mappája a webhely gyökérútvonalának felel meg. Fejlesztés közben az Rsbuild biztosítja a fájlokat; a `page` azokat a kimeneti mappába másolja, míg az S3 mód betölti őket a fő webhely objektumkészletébe. Az offline alkalmazás nem tartalmazza ezeket a fájlokat.

- A webhely ikonját a webhelykönyvtárban található `logo.svg` fájlból olvassa be. Helyi összeállítás során az eredeti fájlt `public/favicon.svg` néven másolja át. Az S3 mód memóriában hozza létre az azonos nevű objektumot. Mindkét mód létrehozza a `favicon.ico`-t, a PNG-formátumú ikonokat és az alkalmazáslistát. A böngésző a `/favicon.ico` útvonalról tölti be a lap ikonját.
- A fejlesztési szerver az útvonalak beolvasásakor csak a forrásszöveget tölti be; az adott nyelvű fordítást csak akkor olvassa be, amikor hozzáférnek egy oldalhoz, könyvtárhoz vagy indexhez. A fordításokat és a hiányos fordítások eredményeit a következő beolvasásig gyorsítótárban tárolja. A közzététel előtt továbbra is ellenőrzi valamennyi oldal fordítását.
- A fejlesztői szerver a webhely-, komponens- és bővítménymappákban rövid időn belül megtörtént mentéseket egyetlen átvizsgálásba összevonja. Az átvizsgálások sorban futnak, sikeres befejezést követően az útvonalváltás megtörténik. Konfigurációs hiba esetén a meglévő lap megmarad; a javítás és az újramentesítés után a folyamat újraindítható.
- A fejlesztési szerver figyeli az ikon forrásfájlját. Mentés után az ikon automatikusan újrakészül, majd értesítés kerül küldésre az oldal frissítéséhez. Ha az SVG átmenetileg nem értelmezhető, az előző verzió ikonja megmarad, és a hiba kijavítása után a frissítés folytatódik.
- Az alkalmazáslista 192, illetve 512 pixeles méretben átlátszó ikonokat és vágási ikonokat biztosít. A vágási ikonok és az Apple érintéses ikonjai a `favicon.bg` háttérszínét használják. A `favicon.pad` a 64 egységnyi vászon egyoldali kitöltését jelöli, alapértelmezés szerint 12. A vágási ikonok esetében legalább 14 kitöltés szükséges ahhoz, hogy a négyzet alakú minta mind a négy sarka a [kör alakú biztonsági zónán](https://www.w3.org/TR/appmanifest/#icon-masks) belül maradjon.
- Küldje be az ikon forrásfájlját, az oldal konfigurációját és a kézzel karbantartott nyilvános fájlokat. A `public/` alatt automatikusan létrejövő ikonokat és alkalmazáslistát nem kell beküldeni; a fájlok neve a projekt gyökérkönyvtárában található `.gitignore` fájlban olvasható.
- Az első indításkor létrejön a hiányzó `robots.txt`, amelyet az követő futtatásokban megőriznek a kézzel végzett módosítások. A domain megváltoztatásakor a fájlban szereplő webhelytérkép címét is frissíteni kell.
- A domain-ellenőrzési fájlok a `public/` mappába helyezhetők. A webhelytérkép és az RSS az útvonalak alapján generálódik, ezért nem kell kézzel karbantartani őket.

## Segédexportok

Útvonal szerinti importálás esetén az alábbi összeállítási segédfelületek is elérhetővé válnak:

- Az `@webc.site/site/conf.js` `confLoad(options)` függvényének paraméterei: `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; a függvény a normalizált webhelykonfigurációt adja vissza.
- Az `@webc.site/site/dev.js` alapértelmezetten a fejlesztői szerver indítási függvényét exportálja, paraméterei: `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- A `@webc.site/site/route.js` fájl `routeScan(conf)` függvénye: `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` értéket ad vissza. Forrásfájllal rendelkező oldalak a `page.source.text(lang)` függvénnyel olvassák be a fő tartalmat. A korábban `text.get(lang)` függvényt hívó helyeket erre a függvényre kell áttérni; a fordítás meglétének ellenőrzésekor `undefined`-dal kell összehasonlítani.
- Az [parancssori eszköz](https://www.npmjs.com/package/@webc.site/cli) már konfigurálva van a fordítási és komponensközzétételi visszahívásokhoz.
