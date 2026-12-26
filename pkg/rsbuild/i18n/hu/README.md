# @webc.site/rsbuild

A webc-hez készült [Rsbuild](https://rsbuild.dev/) fordítóbeépülő, stílusellenőrző és közös indító kódgenerátor.

Feladata a Stylus-fordítás és a komponensek közötti stíluskorlát-ellenőrzés csatolása, a `$i18n` makrók komponens-/bemutatóhatár szerinti átírása, a fejlesztési időszak igény szerinti nyelvi csomagjainak és az SSE forrófrissítési interfészének biztosítása, valamint a futásidejű útvonal-leképezés és az indító kód generálása.

## Használat

A minta a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) fájlból származik:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus- és $i18n-fordító beépülő modulokat tartalmazó konfiguráció létrehozása
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Komponens-stíluszabályok ellenőrzése (a _.styl-ben komponensek közti @import tilos)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfész

### rsbuildConf

`rsbuildConf(opts = {})` egy teljes Rsbuild-konfigurációs objektumot hoz létre:

- `cwd`: a projekt gyökérkönyvtára, alapértelmezés szerint `process.cwd()`.
- `entry`: az Rsbuild belépési pontjainak objektuma, például `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: a kimeneti könyvtár, a `cwd` könyvtárhoz képest, alapértelmezés szerint `'dist'`.
- `html_template`: az oldal sablonjának elérési útja; csak akkor érvényes, ha az HTML-bővítmény nincs letiltva.
- `asset_prefix`: az erőforrások elérési címének előtagja; elhagyása esetén az Rsbuild alapértelmezett értéke használatos.
- `clean_dist`: meghatározza, hogy a buildelés előtt ki kell-e tisztítani a kimeneti könyvtárat; alapértelmezés szerint a termelési módban engedélyezett.
- `flat_hash`: ha `true` értékre van állítva, az erőforrásokat a kimenet gyökérkönyvtárába helyezi el, 12 karakteres tartalomalapú hashet és a `flat_ext_li` által megadott kiterjesztést használva. Ezt a módot a bemutató-előnézethez és az oldalépítéshez alkalmazzák.
- `single_bundle`: ha `true` értékre van állítva, letiltja az aszinkron kódblokkokat és a beágyazott stílusokat, valamint a képeket és más erőforrásokat Data URL-formátumba konvertál, így egyetlen offline csomagot állít elő.
- `imports`: a külső függőségek leképezése; a kulcsok modulnevek vagy `/` karakterrel záruló előtagok, a megfelelő importok pedig natív ESM-külső importként maradnak meg.
- `flat_ext_li`: a `flat_hash` módban használt `[js, css, font, svg, png]` kiterjesztéslista, alapértelmezés szerint `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: a forrásnyelv, alapértelmezés szerint `zh`.
- `is_prod`: meghatározza, hogy engedélyezve van-e a termelési mód; alapértelmezés szerint `false`. Engedélyezésekor `mode: 'production'` értéket állít be, és továbbítja a bővítmények számára.
- `manifest` és `demo_manifest`: a termelési mód nyelvcsomagjainak listája, amely az `i18nReg` és az `i18nDemo` létrehozásához szolgál.
- `define`: fordítási időben cserélhető konstansok táblázata.
- `disable_html`: ha `true` értékre van állítva, letiltja az HTML-bővítményt.
- `emit_manifest`: ha `true` értékre van állítva, létrehozza az Rsbuild-manifestfájlt.
- `onI18n`: a szótárfrissítés visszahívási függvénye `onI18n(comp_key)`; elhagyása esetén SSE-n keresztül terjesztik az frissítést.
- `extra_plugins`: az Rsbuild-bővítmények listája, amely a WebC-bővítmények után kerül hozzáadásra.
- `extra_alias`: olyan elérési útvonal-aliasok listája, amelyek a futásidőbeli aliasok után kerülnek hozzáadásra, és felülírhatják a beépített leképezéseket.

A konfiguráció mindig a `web` környezetet használja; figyelés közben figyelmen kívül hagyja a `.git`, a `node_modules` és az `i18n` könyvtár minden szintjét.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` az alapértelmezett belépési pontból exportál; minden mező elhagyható, a `cwd` alapértelmezés szerint `process.cwd()`, a `from_lang` értéke `zh`, az `is_prod` értéke `false`, a manifestek pedig alapértelmezés szerint üres objektumok.

A fejlesztési kérések `DEV_I18N_PREFIX` előtagját és az `I18N_WATCH_PATH` eseményfolyam-útvonalat a `@webc.site/rsbuild/const.js` fájlból exportálják; értékeik rendre `/_i18n/` és `/_i18n_watch`. A bővítmény működése:

- A `.styl` fájlok konvertálása előtt végrehajtja a `stylCheck` ellenőrzést, majd az `@1-/stylus` segítségével fordítja le őket.
- A `.pug` sablonokat böngészőoldali DOM-frissítő modulokká fordítja.
- A `@webc.site/compile` `i18nFile` funkcióján keresztül konvertálja az `$i18n` makrót importáló modulokat; felfelé keresi a legközelebbi `i18n/<from_lang>/_.nt` fájlt, és automatikusan levágja a `demo/` könyvtár határánál, hogy a bemutatófájlok ne használhassák véletlenül a komponens saját szövegeit.
- Termelési módban a fő csomag szövegei a `manifest` alapján kerülnek lefordításra `i18nReg` formátumba, a bemutatócsomag szövegei pedig a `demo_manifest` alapján `i18nDemo` formátumba.
- A fejlesztési szerver `/_i18n/<comp_key>/<lang>.js` útvonalon igény szerinti fordítási interfészt, `/_i18n_watch` útvonalon pedig SSE-küldést biztosít. A `.nt` fájlok változásainak figyelésekor meghívja az `onI18n(comp_key)` függvényt; annak elhagyása esetén az eseményt az SSE-klienseknek terjeszti.

### boot és runtimeMapBuild

A `@webc.site/rsbuild/boot.js`-ből importálva:

- `runtimeMapBuild()`: feldolgozza az `@webc.site/rsbuild/css.js` és az `@webc.site/pugc/rt.js` tényleges elérési útjait, majd `{ alias, dl_map }` objektumot ad vissza. Az `alias` az Rsbuild számára szolgál a futásidőbeli importok feldolgozásához, a `dl_map` pedig modulneveket `[letöltési fájl név, abszolút elérési út]` párokhoz képez.
- `i18nBootCode(opts)`: nyelvkezdő kódsztringet generál. Az `opts` a következő mezőket támogatja:
  - `ui_root`: a komponenskönyvtár, amely az `ui/$i18n/_.js` fájl megtalálásához szükséges.
  - `lang_li`: az elérhető nyelvek listája.
  - `from_lang`: a forrásnyelv, alapértelmezés szerint üres karakterlánc.
  - `lang_expr`: a kezdő nyelvet átadó kifejezés karakterlánca; elhagyása esetén a futásidő észleli.
  - `lang_hash_li`: az egész oldal nyelvcsomagjainak hashlistája; átadása esetén `setPacks(lang_base, lang_hash_li)` hívást generál.
  - `lang_base`: a nyelvcsomagok előtagja, alapértelmezés szerint `'/'`.
  - `dev_watch`: ha `true` értékre van állítva, az `$i18n/dev.js` fájlból importálja a `devWatch` függvényt, és csatlakoztatja a forrófrissítési eseményfolyamhoz.

### stylCheck és stylCompile

Importálás a `@webc.site/rsbuild/stylCheck.js`-ből:

- `stylCheck(code, file_path)`: ellenőrzi, hogy minden `/_.styl` végződésű fájl tartalmaz-e `@import` szabályt; komponenseken átívelő hivatkozást találva `[10, message]` strukturált hibát dob, és arra utal, hogy az importot a `_.js` fájlban kell megadni.
- `stylCompile(code, file_path)`: először végrehajtja a `stylCheck` ellenőrzést, majd az `@1-/stylus` segítségével natív ágyazást megőrző CSS-karakterlánccá fordít. Ezt a belépési pontot a fejlesztési előnézet, az oldalépítés és a komponensforgalmazás egyaránt használja.

### Stílusinjekció és eseményfolyam

- `css(txt, root = globalThis.document)`：Az `@webc.site/rsbuild/css.js` fájlból importálva. A stíluszöveget beinjektálja a megadott dokumentumba vagy Shadow Root-ba, a konténer alapján eltávolítja a duplikátumokat, visszaadja az injektált `CSSStyleSheet`-et vagy `<style>` elemet; duplikált vagy érvénytelen esetén `null`-t ad vissza.
- `cssLoad(url, doc = globalThis.document)`：A dokumentumba injektál egy a megadott `url`-re mutató stíluslap-hivatkozást, a cím alapján eltávolítja a duplikátumokat, majd visszaadja a `<link>` elemet vagy `null`-t.
- `sseHub()`：Az `@webc.site/rsbuild/sse.js` fájlból importálva, `{ serve, broadcast, close }` objektumot ad vissza. A `serve(req, res)` átveszi az SSE-választ, a `broadcast(data = 'reload')` üzenetet sugároz, a `close()` pedig befejezi a kapcsolatot és törli az összes klienst.
