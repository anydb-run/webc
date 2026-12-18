# Oldalépítési interfész

Az oldalkonfigurációt, a Markdown-dokumentumokat, a komponensbemutatókat és a nyilvános erőforrásokat telepíthető statikus oldallá építi, miközben szükség szerint betöltendő interaktív szigeteket, nyelvi csomagokat, webhelytérképeket és ikonokat is kimenetel. Támogatja a `page`, az `app` és az `s3` módot.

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
- `setUiDir(dir)` megadja a komponenskönyvtárat; elhagyásakor a konfiguráció `ui_dir` vagy `ui` mezője kerül felhasználásra.
- `setFromLang(lang)` megadja a forrásnyelvet; elhagyásakor a konfiguráció `from` vagy `zh` mezője kerül felhasználásra.
- `setMode(mode)` kiválasztja a `page`, az `app` vagy az `s3` módot; alapértelmezés szerint `page`.
- `setOut(dir)` megadja a kimenet gyökérkönyvtárát; elhagyásakor a konfiguráció `out` mezője kerül felhasználásra. A tényleges kimenet az `<out>/<mode>` könyvtárban található, `s3` esetén pedig ezen belül a `www` könyvtárban. Az építés törli az aktuális mód kimeneti könyvtárát.
- `setCacheDir(dir)` megadja a gyorsítótár gyökérkönyvtárát; alapértelmezés szerint `.cache/webc-site`.
- `setExt(ext)` beállítja az oldalak útvonal-kiterjesztését; alapértelmezés szerint üres karakterlánc. Az `app` mód mindig mellőzi a kiterjesztést.
- `setImportmap(enable = true)` meghatározza, hogy használhatók-e a konfiguráció importleképezései; alapértelmezés szerint engedélyezve.
- `setExtensionless(enable)` meghatározza, hogy elhagyhatók-e a statikus erőforrások kiterjesztései; elhagyásakor a konfiguráció értéke kerül felhasználásra, `s3` esetén pedig alapértelmezés szerint elhagyhatók.
- `setTran(enable)` meghatározza, hogy az építés előtt meghívható-e a fordítási visszahívás; elhagyásakor a konfiguráció `tran` mezője kerül felhasználásra.
- `setWriteHistory(enable = true)` meghatározza, hogy írhatók-e az oldalak előzményei; letiltás esetén csak a meglévő előzmények kerülnek betöltésre.

### Statikus erőforrások

- `setCdnOut(dir)` beállítja az erőforrások kimeneti könyvtárát.
- `setCdnPrefix(prefix)` beállítja az erőforrás-címek prefixét, amelyhez szükség esetén szálca kerül hozzá.
- `setSuffix(suffix)` megad egy egységes kiterjesztést; a `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` és `setBinSuffix` módszerek külön-külön felülírják az adott erőforrástípus beállítását.
- `setEmit(emit)` egyéni erőforrás-írást tesz lehetővé. Az `emit(buf, kind, ext, hash)` függvény fogadja az erőforrás tartalmát, típuskódját, kiterjesztését és tartalom-összegzését, majd visszaadja az erőforrás kulcsát. Elhagyásakor az erőforrásokat a kimeneti könyvtárba írja; `s3` módban emellett meghívja az `upload(key, buf, mime)` függvényt.
- `setConcurrency(n = 16)` beállítja az erőforrások párhuzamos írásának számát.

### Előnézet és visszahívások

- `setPreview(enable)` helyi előnézeti szolgáltatást indít az építés után.
- `setHost(host)` és `setPort(port)` megadja az előnézeti szolgáltatás figyelési címét és portját; elhagyásakor a konfiguráció `preview.host` és `preview.port` mezői kerülnek felhasználásra.
- `setTranslate(translate)` fordítási függvényt regisztrál. A fordítás engedélyezése esetén az építés előtt meghívásra kerül a `translate(conf)` függvény.
- `setPublish(publish)` komponensközzétételi függvényt regisztrál. `page` módban meghívásra kerül a `publish(conf, cacheDir, version)` függvény.

## Építési eredmény

`await job.build()` az aktuális építés összesítését adja vissza:

- `mode`: az aktuális építési mód.
- `out_dir` és `cdn_out_dir`: az oldal gyökérkönyvtárának, illetve a statikus erőforrások könyvtárának abszolút elérési útja.
- `comp_li`: az építésben részt vevő komponensek névlistája.
- `lang_li`: az építéshez használt nyelvek listája.
- `route_li`: az oldalak kimeneti elérési útjainak listája, a nyelvi prefixek nélkül.
- `lang_hash_li`: az egyes nyelvekhez tartozó `[i18n_hash, data_hash]` erőforrás-összegzések listája.
- `pfx_li`: az `asset`, `data`, `i18n` és `font` négy erőforrástípus prefixei.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` az oldal gyökércíme; a `name` és az `author` az oldalak metaadataihoz szolgál.
- `from`, `out`, `ui_dir` és `ext` az építés alapértelmezett értékeit biztosítja, amelyeket a feladatmódszerek felülírhatnak.
- `pug`, `view`, `i18n`, `entry`, `history` és `public` az oldalkönyvtárhoz vagy a projekt gyökérkönyvtárához viszonyított elhelyezkedést jelöli.
- `doc_comp` megadja a Markdown-dokumentumokhoz használt komponenseket; alapértelmezés szerint `Code`, `H1`, `Md` és `O`.
- `css` a globális stíluslapok listája; az `app` mód figyelmen kívül hagyja.
- A `math.font` a képleteket tartalmazó oldalak betöltésekor használt betűtípus-stíluslapot jelöli, az `md` pedig a dokumentumhivatkozások, a tartalomjegyzék és a képek alapcímét, valamint a külső hivatkozások új ablakban megnyitásának viselkedését szabályozza.
- A `favicon` az oldalikon forrásfájlját, háttérszínét, kitöltését, nevét és témaszínét szabályozza; az `app` módban nem készül ikon.
- A `preview.host` és a `preview.port` az előnézeti szolgáltatás alapértelmezett értékei.
- A `not_found.view` a 404-es oldal nézetét határozza meg; elhagyása esetén ellenőrizni kell, hogy létezik-e a `pug/404.pug`.

### Célkonfiguráció és közzététel

A `page`, az `app` és az `s3` szakasz külön-külön felülírja az adott mód konfigurációját; a `publish` által hivatkozott JS-modul alapértelmezés szerint egy `{ page, app, s3 }` objektumot exportál, amely összevonásra kerül a megfelelő célkonfigurációval.

- A `prefix` a statikus erőforrások címének előtagját állítja be; a `page` alapértelmezett értéke `/a/`, az `s3` esetében pedig olyan címet kell megadni, amely eltérő forrású, mint az oldal.
- A `cdn_out` a statikus erőforrások kimeneti könyvtárát, a `suffix` az erőforrások utótagját, az `ext` pedig az oldalútvonalak fájlkiterjesztését állítja be.
- Az `extensionless` szabályozza, hogy elhagyásra kerülnek-e az erőforrások utótagjai.
- Az `importmap` a külső függőségek leképezését állítja be. Mind a névnek, mind a címnek vagy `/`-rel kell végződnie, vagy egyik sem végződhet `/`-re. Az `app` módban minden függőséget előre be kell csomagolni; az importleképezés nem hagyható meg.
- Az `s3.upload` erőforrás-kulcsot, tartalmat és MIME-típust fogad, statikus erőforrások feltöltésére; elhagyása esetén azok csak a helyi könyvtárba kerülnek kiírásra.

### Navigáció és útvonalak

A `nav` meghatározza a navigációs elemeket; minden elem tartalmaz `key`, `href` és opcionálisan `match` mezőt. A `key` a fordítási kulcsnak felel meg, az `href` a céloldal kimeneti elérési útja, a `match` pedig annak eldöntésére szolgál, hogy az aktuális elem kiemelve jelenjen-e meg.

A `route` az oldalak forrását és kimenetét határozza meg; minden elem mezői a következők:

- `src`: a forrásfájl sablonja, amely támogatja a `{lang}`, `{name}` és `{path}` helyettesítéseket; elhagyása esetén olyan oldalnak tekintendő, amelynek csak kimenete van.
- `out`: a kimeneti elérési út sablonja, amelyben ugyanazok a helyettesítők használhatók, mint a `src` esetében.
- `view`: a rendereléshez használt nézet neve, alapértelmezés szerint `doc`.
- `ignore`: az figyelmen kívül hagyandó fájlok vagy relatív elérési utak listája.
- `rss`: ha `true` értékre állítjuk, az alapértelmezett RSS kerül hozzáadásra; csatorna név is megadható.
- `back`: a visszaállítási cél, amely `out`, a fordítási kulcs `label` mezője és a `mode` (`all` vagy `mob`) elemeket tartalmazza.
- `href_base`, `dir_base`, `img_base`: felülírja a dokumentumhivatkozások, a tartalomjegyzék és a képek alapcímét.
- `ext_blank`: felülírja, hogy a külső hivatkozások új ablakban nyílnak-e meg.

A Frontmatter-ben `publish: false` értékkel ellátott Markdown-oldalak átugrálásra kerülnek. Az oldalak a kimeneti elérési út szerint stabilan rendezve vannak; azonos kimenethez csak az első megfelelő forrás marad meg.

## Nyilvános fájlok

A projekt gyökérkönyvtárában található `public/` mappa a weboldal gyökérútvonalának felel meg. Fejlesztés közben az Rsbuild közvetlenül szolgáltatja a fájlokat; a `page` és az `s3` összeállításakor azok a weboldal gyökérkönyvtárába kerülnek másolásra. Az offline `app` nem tartalmazza ezeket a fájlokat.

- Az oldalikon alapértelmezés szerint a `site/logo.svg` fájlból kerül beolvasásra; a `favicon.src` segítségével relatív elérési út adható meg a weboldal konfigurációs fájljához képest. Az összeállítás során a forrásfájl változatlanul másolásra kerül a `public/favicon.svg` helyre, és `favicon.ico`, PNG-ik, valamint alkalmazáslista is létrejön. A böngésző a `/favicon.ico` fájlból olvassa be a lapfül ikonját.
- A fejlesztési szerver figyeli az ikon forrásfájlját. Mentés után az ikon automatikusan újrakészül, majd értesítés kerül küldésre az oldal frissítéséhez. Ha az SVG átmenetileg nem értelmezhető, az előző verzió ikonja megmarad, és a hiba kijavítása után a frissítés folytatódik.
- Az alkalmazáslista 192, illetve 512 pixeles méretben átlátszó ikonokat és vágási ikonokat biztosít. A vágási ikonok és az Apple érintéses ikonjai a `favicon.bg` háttérszínét használják. A `favicon.pad` a 64 egységnyi vászon egyoldali kitöltését jelöli, alapértelmezés szerint 12. A vágási ikonok esetében legalább 14 kitöltés szükséges ahhoz, hogy a négyzet alakú minta mind a négy sarka a [kör alakú biztonsági zónán](https://www.w3.org/TR/appmanifest/#icon-masks) belül maradjon.
- Küldje be az ikon forrásfájlját, az oldal konfigurációját és a kézzel karbantartott nyilvános fájlokat. A `public/` alatt automatikusan létrejövő ikonokat és alkalmazáslistát nem kell beküldeni; a fájlok neve a projekt gyökérkönyvtárában található `.gitignore` fájlban olvasható.
- Az első indításkor létrejön a hiányzó `robots.txt`, amelyet az követő futtatásokban megőriznek a kézzel végzett módosítások. A domain megváltoztatásakor a fájlban szereplő webhelytérkép címét is frissíteni kell.
- A domain-ellenőrzési fájlok a `public/` mappába helyezhetők. A webhelytérkép és az RSS az útvonalak alapján generálódik, ezért nem kell kézzel karbantartani őket.

## Segédexportok

Útvonal szerinti importálás esetén az alábbi összeállítási segédfelületek is elérhetővé válnak:

- A `@webc.site/site/conf.js` modul `confLoad(options)` függvénye: a paraméterek közé tartozik a `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` és `importmap`; a függvény a normalizált weboldal-konfigurációt adja vissza.
- A `@webc.site/site/dev.js` modul alapértelmezés szerint a fejlesztési szerver indítási függvényét exportálja; a paraméterek közé tartozik a `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` és `host`.
- A `@webc.site/site/route.js` modul `routeScan(conf)` függvénye: `{ comp_li, lang_li, page_li }` objektumot ad vissza.
- A `@webc.site/site/public.js` modul `publicCopy({ public_dir, out_dir, worker_file })` függvénye másolja a nyilvános fájlokat, és összeállítja a Service Workert; a `faviconWatch(conf, cache_dir, reload)` függvény figyeli az ikon forrásfájlját.
- A `@webc.site/site/history.js` modul `historyRead(csv_path)` függvénye elolvassa az oldalak előzményeit; a `historySync(csv_path, item_li, cwd, now_iso?)` függvény egyesíti és elmenti az előzményeket.
- Az [parancssori eszköz](https://www.npmjs.com/package/@webc.site/cli) már konfigurálva van a fordítási és komponensközzétételi visszahívásokhoz.
