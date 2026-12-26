# Szótárak igény szerinti betöltése, a nyelv váltásakor a komponensek helyben frissülnek

A komponensek az `$i18n` segítségével iratkoznak fel a szövegekre. Több komponens megosztja az aktuális nyelvet, az azonos forrású lapok pedig a `BroadcastChannel` segítségével szinkronizálnak. Nyelvválasztó gomb használatakor az [I18n](../../../I18n/i18n/zh/README.md) komponenssel együtt alkalmazandó.

## Nyelv váltása

A WebC-webhelyek és az önálló előnézetek automatikusan inicializálódnak. Ha saját alkalmazást állít össze, a komponensek csatolása előtt állítsa be a nyelvek listáját és az alapnyelvet. Ha a harmadik paraméter elmarad, az `init` automatikusan észleli az alapnyelvet.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Az alkalmazás bezárásakor előbb hívja meg az `un()` függvényt a saját előfizetés törléséhez, majd az `unLang()` függvényt a lapok közötti csatorna bezárásához, a gyorsítótár megtisztításához és a szótárhoz való kötődés leállításához. Újrainicializálás után a régi törlőfüggvény nem zárja be az új példányt.
- `init(lang_li, source, initial?)`: beállítja a rendelkezésre álló nyelvek listáját és az alapnyelvet; ha `initial` elmarad, automatikusan történik érzékelés, és visszaadja a törlőfüggvényt. Paraméter nélkül hívva leállítja a figyelést, bezárja a csatornát és kiüríti a gyorsítótárat.
- `LANG` és `LANG_LI` rendre az aktuális nyelvet és a rendelkezésre álló nyelvek listáját jelöli.
- `langDetect(lang_li, source, candidate?)`: sorrendben megpróbálja illeszteni a megadott nyelvet, a helyi tárolt értéket és a böngésző preferenciáit, végül pedig az alapnyelvre vagy a lista első elemére válthat.
- `onLang(fn)`: ha már létezik nyelv, azonnal meghívja egyszer a függvényt. Az eltávolításkor hívja meg a visszaadott `un()` függvényt.
- `setLang(code)`: frissíti az aktuális nyelvet, és értesíti az előfizetőket. Ugyanazon nyelv ismételt beállítása nem vált újratöltést.

## Komponensszövegek

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` kezeléséhez WebC-kompilátor szükséges. A callback paraméterei a komponens alapnyelvéhez tartozó `_.nt` kulcsoknak felelnek meg. Az eltávolításkor hívja meg az `un()` függvényt. Futás közben figyelmen kívül hagyja a nyelv váltása előtt vagy az eltávolítás után visszaadott régi kéréseket. Ha az aktuális kérés sikertelen, megtartja a már megjelenített szövegeket, a hibát a konzolra írja, és törli a sikertelen gyorsítótárat. A nyelv következő betöltésekor újra kikérdezhető. A közvetlenül telepített vagy CDN-ről importált komponensek már elkészültek a fordítással.

## Betöltési módok

- A teljes webhelyhez használja a `setPacks(prefix, hash_li)` függvényt; a `hash_li` sorrendje megegyezik a nyelvi lista sorrendjével. A `setProdLoad(load)` függvénnyel regisztrálhat egyéni betöltőt; a `load(code)` függvény Promise-et ad vissza, amely egy komponensazonosítók szerint rendezett kétdimenziós tömbként kerül feloldásra, ahol az egyes komponensek bejegyzései a fordítási sorrendben állnak. Az újraregisztrálás kiüríti a teljes webhely nyelvi csomagjainak gyorsítótárát.
- `langWait(code)` előbetölti a teljes webhely nyelvi csomagját. A nyelvillesztés eredménye alapján olvassa be a gyorsítótárat, betöltési hiba esetén pedig kivételt dob. Fejlesztési módban az `$i18n/dev.js` fájlból importálható a `devWait(comp_key, code)` függvény, amellyel egyetlen komponens szótára előbetölthető.
- `i18nReg(comp_id, apply)` a teljes webhely szótárára iratkozik fel; az `i18nComp(meta_url, source, lang_li, base_rel, apply)` egy független komponens szótárára iratkozik fel; az `i18nDemo(source, lang_li, prefix, hash_li, apply)` pedig egy online bemutató szótárára. Mindhárom függvény visszaad egy törlőfüggvényt, az `apply` pedig a komponenshez tartozó bejegyzés-tömböt vagy -objektumot kapja meg.
- `@webc.site/ui/$i18n/dev.js` emellett az `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` és `devWatch(path, refresh = i18nDevDrop)` függvényeket is exportálja. A `devWatch` függvény visszaad egy leállító függvényt, és az oldal elrejtésekor automatikusan lezárja az eseményfolyamot. A komponensforráskód egységesen az `$i18n` használatát alkalmazza; a fejlesztési kompilátor automatikusan kiválasztja a fejlesztési bejáratot, míg a letölthető és a CDN-verzió nem tartalmaz forrófrissítési logikát.
