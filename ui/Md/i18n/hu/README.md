# Könnyű, biztonságos Markdown-renderő komponens

Markdown-szöveget renderel zökkenőmentes, vászonalapú elrendezésű csomópontokká, kiszűri a veszélyes hivatkozási protokollokat, és beágyazza a `Code` kódblokkokat és másológombokat.

## Beépítési tudnivalók

Elég átadni a konténert és a Markdown-szöveget a tartalom megjelenítéséhez; a kódblokkokat és a másolásgombot a komponens csatolja. Ha a hívó fél már létrehozta a statikus HTML-t, használja az `mdHydrate(root)` függvényt a kódblokkok átvételéhez, így elkerülhető a tartalom ismételt renderelése.

## Használati példa

```js
const [setMd, unmount] = Md(host, '# Cím\n\nTartalom szöveg')
```

A kódszöveg azonnal megjelenik. Egy kódblokk észlelésekor töltődik be a `Code` és a `Copy`, ezalatt a jobb felső sarokban egy kis méretű `Load` jelzés jelenik meg. Betöltési hiba esetén a szöveg továbbra is kézzel kijelölhető. A renderelési beállításokat a [markdown](https://webc.site/zh/ui/markdown) `mdOptions()` függvényével hozza létre, majd adja át a negyedik paraméterként. A tartalom frissítéséhez hívja meg a `setMd(next_md, next_opt)` függvényt, a komponens eltávolításakor pedig az `unmount()` függvényt.

## Paraméterek és exportok

- Az alapértelmezett export `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: csatolja a dokumentumkonténert, és `[setMd, unmount]` párost ad vissza. A `setMd(next_md, next_opt)` felcseréli a tartalmat és a beállításokat.
- A `codeMount(host, code, lang)` függvénnyel testre szabhatók a kódblokkok. A `host` a kódblokk helyőrző csomópontja, a `code` a kódszöveg, a `lang` pedig a kódblokk nyelvi azonosítója. A visszatérési érték második eleme az eltávolítási függvény. Elhagyása esetén a beépített `Code` komponens és másolásgomb kerül használatra.
- Az `opt` paraméter elfogadja a [markdown](https://webc.site/zh/ui/markdown) renderelési beállításait, beleértve a `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` és `font_url` beállításokat.
- Az opcionális `onTitle(title)` visszahívás az első rendereléskor, valamint minden tartalomcsere után szinkron módon megkapja az első sor első szintű címét. Cím hiányában üres karakterláncot kap. Közvetlenül használható egy felugró ablak címének frissítésére.
- Ha csak a címet és a metaadatokat kell beolvasni, importálja az `mdBrief` függvényt az `@webc.site/ui/markdown.js` fájlból; így elkerülhető a komponens stílusainak betöltése.
- A `mdSplit(md_text = '')` néven exportált függvény kinyeri az első `# ` címet rövidítésként, és `[brief, body, meta]` hármas párost ad vissza.
- A `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` néven exportált függvény közvetlenül a megadott csomópontba rendereli a tartalmat, és egy tisztítási függvényt ad vissza.
- `mdHydrate(root)` néven exportáljon egy függvényt: automatikusan csomagolja be a statikusan renderelt `pre.MdCode` kódblokkokat egy konténerbe, és rögzítse hozzá a `Copy` másolásgombot, majd adja vissza az eltávolítási függvényt.
