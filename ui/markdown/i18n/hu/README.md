# Regexmentes állapotgép-alapú Markdown-feldolgozó

Tiszta JS-ben megvalósított állapotgép-alapú CommonMark / GFM / Frontmatter / Math Markdown-feldolgozó és HTML-konverter. A magfeldolgozó kód regexmentes, beépített izomorf HTML-biztonsági szűrővel rendelkezik, és szükség esetén dinamikusan importálja az `ui/math` modult a képletek megjelenítéséhez.

## Használat

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` és `toHtml(md_text, opt)` ugyanazokat a renderelési beállításokat használja. Minden `mdOptions()` hívás különálló példányt hoz létre.

- A `setBreaks`, `setStripH1`, `setHeadingIds` és `setExtBlank` rendre a sortörés-kezelést, az első szintű fejlécek eltávolítását, a fejléc-azonosítók generálását és a külső hivatkozások új ablakban megnyitását szabályozza.
- A `setPrefix(href_prefix, src_prefix = '')` egyetlen hívásban állítja be a hivatkozások és az erőforrások előtagját; ha az erőforrás-előtag üres, akkor a hivatkozás-előtagot használja fel újra.
- A `setHrefResolve(resolve)` egyéni hivatkozás-feldolgozó függvényt állít be, amelynek aláírása: `resolve(raw, is_img)`, ahol az `is_img` a képcímeket különbözteti meg. Ha nem üres karakterláncot ad vissza, azt részesítik előnyben; ha üres értéket, akkor visszatérnek az előtagok összeillesztéséhez.
- A `setMathRender(render)` képletrenderelő függvényt injektál, amelynek aláírása: `render(tex, display)`; ha a `display` értéke igaz, blokk szintű képletet renderel. Elhagyása esetén az alapértelmezett MathML-t adja vissza.
- A `setMathFont(url)` megadja az aszinkron renderelés során betöltendő betűtípus-lap URL-jét; üres karakterlánc esetén a betöltés letiltható.
- A `parse(md_text = '')` blokk szintű AST-t, `meta`-t és `has_math`-t ad vissza. A `mdBrief(md_text = '')` `[title, body, meta]` tuple-t ad vissza. A `render(md_text = '', opt?)` és a `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` objektumot ad vissza.

## Jellemzők

- Regexmentes, tisztán karakteralapú állapotgép; böngészőkkel, Node-dal és Bunnel egyaránt kompatibilis
- Támogatott: Frontmatter (csak a `tag`, `date`, `author`, `publish` mezőket ismeri fel, mindegyik elhagyható; `tag` a `#a #b` vagy listás formátumot használhatja; a `publish: false` jelölésű oldalak fejlesztési módban vázlatként előnézhetőek, a közzétételi buildnél kihagyásra kerülnek; a cím az első H1-ből származik), GFM táblázatok, feladat-jelölőnégyzetek, GitHub Alert idézőblokkok, cím-anker TOC
- Beépített izomorf állapotgép-alapú XSS-szűrő (blokkolja a `javascript:`, `vbscript:`, valamint a nem képi `data:` hivatkozásokat, továbbá veszélyes címkéket és eseményeket)
- Automatikusan megkülönbözteti az `$100` árat az `$E=mc^2$` / `$$...$$` sorbeli képletektől, és szükség esetén dinamikusan importálja a `../math/_.js` fájlt
