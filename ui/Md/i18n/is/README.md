# Léttur og öruggur Markdown-vörpunarþáttur

Vörpar Markdown-texta í samfellda myndflöturlagningarstöð, sía hættuleg tengilprótököl og innfærir `Code`-kóðablokkir ásamt afritunartakka.

## Aðgangsaðferðir

Það nægir að senda inn ílát og Markdown-texta til að sýna megininnihaldið; kóðakubbar og afritunartakki eru festir af íhlutnum. Ef kallandinn hefur þegar búið til kyrrstætt HTML, notaðu `mdHydrate(root)` til að yfirtaka kóðakubbana og forðast endurtekna vörpun megininnihalds.

## Notkunardæmi

```js
const [setMd, unmount] = Md(host, '# Titill\n\nEfnisatriði')
```

Kóðatextinn birtist samstundis. Þegar kóðakubbi er fundinn eru `Code` og `Copy` hlaðnir; á meðan birtist lítill `Load` efst til hægri. Jafnvel þótt hleðslan mistekist er hægt að velja textann handvirkt. Búðu til vörpunarstillingar með `mdOptions()` úr [markdown](https://webc.site/zh/ui/markdown) og sendu þær sem fjórða færibreytuna. Notaðu `setMd(next_md, next_opt)` til að uppfæra efnið og `unmount()` við losun.

## Stiklar og útflutningar

- Sjálfgefinn útflutningur `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` festir skjáskjalalátið og skilar `[setMd, unmount]`. `setMd(next_md, next_opt)` skiptir út megininnihaldi og stillingum.
- `codeMount(host, code, lang)` gerir kleift að sérsníða kóðakubba. `host` er staðgengill fyrir kóðakubbinn, `code` er kóðatextinn og `lang` er tungumálamerking kóðahlutarins. Annað gildið sem skilað er virkar sem losunarfall. Ef færibreytur eru slepptar eru innbyggða `Code` og afritunartakki notaðir.
- `opt` tekur við vörpunarstillingum úr [markdown](https://webc.site/zh/ui/markdown), þar á meðal `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Valfrjált afturkall `onTitle(title)` fær fyrstu fyrsta stigs fyrirsögnina samstundis við fyrstu vörpun og í hvert skipti sem megininnihaldið er skipt út. Ef engin fyrirsögn er fyrir hendi fæst tómur strengur. Það má nota afturkallið beint til að uppfæra titil sprettiglugga.
- Ef aðeins þarf að lesa fyrirsögn og lýsigögn má innleiða `mdBrief` úr `@webc.site/ui/markdown.js` til að forðast að hlaða sniðmátum íhlutanna.
- Nafngreindur útflutningur `mdSplit(md_text = '')` sækir fyrstu `# ` fyrirsögnina sem stutta lýsingu og skilar `[brief, body, meta]`.
- Nafngreindur útflutningur `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` vörpar efnið beint á tiltekinn hnút og skilar hreinsunarfalli.
- Skilgreindu og útfluttu `mdHydrate(root)`: Umfataðu sjálfkrafa `pre.MdCode`-kóðablokkur sem eru ritskoðaðar kyrrstætt með umfjöllun og festu `Copy`-afritunartakka, og skilaðu aftur afritunarfalli
