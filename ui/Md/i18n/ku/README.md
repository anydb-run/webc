# Pêkhateya sivik û ewle ya renderkirina Markdownê

Navnîşana Markdownê wekî girêkên rêzkirina canvasê yên bêqutî render dike, protokolên girêdanên xeternak parzûn dike û blokkên kodê yên `Code` bi bişkojka kopiyê re di hundir de vedixe.

## Xalên girêdanê

Konteyner û nivîsa Markdownê veguhezînin da ku naveroka sereke were nîşandan; bloka kodê û bişkojka kopiyê ji aliyê pêkhateyê ve tên veqetandin. Heke aliyê bangker berê HTML-a statîk çêkiriye, `mdHydrate(root)` bi kar bînin da ku bloka kodê bigire dest û ji nû ve nîşandana naveroka sereke pêşî bigire.

## Mînaka bikaranînê

```js
const [setMd, unmount] = Md(host, '# Sernav\n\nNaveroka sereke')
```

Nivîsa kodê yekser tê nîşandan. Dema blokeke kodê tê dîtin, `Code` û `Copy` tên barkirin; di dema bendê de li goşeya jorîn a rastê `Load`-eke biçûk tê nîşandan. Heke barkirin têk biçe jî, hîn jî dikarin nivîsê bi dest hilbijêrin. Bi rêya `mdOptions()` a [markdown](https://webc.site/zh/ui/markdown) vebijarkên renderkirinê çêkin û wan wekî parametreya çaremîn derbas bikin. Ji bo nûkirina naverokê `setMd(next_md, next_opt)` bang bikin; dema rakirinê jî `unmount()` bang bikin.

## Parametre û derxistin

- Di awayê standard de `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` tê derxistin: konteynerê belgeyê veqetîne û `[setMd, unmount]` vegerîne. `setMd(next_md, next_opt)` naveroka sereke û vebijarkan diguherîne.
- `codeMount(host, code, lang)` dikare blokeke kodê bi awayekî xwerû çêbike. `host` girêka cihgir a bloka kodê ye, `code` nivîsa kodê ye û `lang` nîşana zimanê çarçoveyê ye. Hêmanê duyemîn ê nirxê vegerandî wekî fonksiyona rakirinê tê bikaranîn. Heke neyê diyarkirin, `Code` ya hundirîn û bişkojka kopiyê tên bikaranîn.
- `opt` vebijarkên renderkirinê yên [markdown](https://webc.site/zh/ui/markdown) qebûl dike, di nav de `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` û `font_url` hene.
- Callback-a bijarte `onTitle(title)` di renderkirina yekem de û her carê naveroka sereke tê guhertin, sernivîsa asta yekem a rêza pêşîn bi awayekî hevdem distîne. Heke sernivîs tune be, zincîreke vala tê wergirtin. Ev dikare rasterast ji bo nûkirina sernivîsa pencereya pop-up were bikaranîn.
- Heke tenê hewce be ku sernivîs û metadatan were xwendin, ji `@webc.site/ui/markdown.js` `mdBrief` îthal bikin; bi vî awayî barkirina şêwazên pêkhateyê nayê kirin.
- Derxistina bi nav `mdSplit(md_text = '')`: sernivîsa yekem a bi `# ` wekî kurteyê derdixe û `[brief, body, meta]` vegerîne.
- Derxistina bi nav `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: naverokê rasterast li girêka diyarkirî render dike û fonksiyona paqijkirinê vegerîne.
- `mdHydrate(root)` bi navî bikare: ji bo bloka kodê ya `pre.MdCode` ya ku bi awayê statîk tê renderkirin, bi awayekî xweber konteynerekî dorpêç bike û bişkojka kopiyê ya `Copy` pê ve girê bide, paşê fonksiyona rakirinê vegerîne
