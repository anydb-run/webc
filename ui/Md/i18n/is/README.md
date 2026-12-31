# Léttur og öruggur Markdown-vörpunarþáttur

Vörpar Markdown-texta í samfellda myndflöturlagningarstöð, sía hættuleg tengilprótököl og innfærir `Code`-kóðablokkir ásamt afritunartakka.

## Aðgangsaðferðir

Það nægir að senda inn ílát og Markdown-texta til að sýna megininnihaldið; kóðakubbar og afritunartakki eru festir af íhlutnum. Ef kallandinn hefur þegar búið til kyrrstætt HTML, notaðu `mdHydrate(root)` til að yfirtaka kóðakubbana og forðast endurtekna vörpun megininnihalds.

## Notkunardæmi

```js
const [setMd, unmount] = Md(host, '# Titill\n\nEfnisatriði')
```

Kóðatextinn birtist samstundis. Þegar kóðakubbi er fundinn eru `Code` og `Copy` hlaðnir; á meðan birtist lítill `Load` efst til hægri. Jafnvel þótt hleðslan mistekist er hægt að velja textann handvirkt. Búðu til vörpunarstillingar með `mdOptions()` úr [markdown](https://webc.site/zh/ui/markdown) og sendu þær sem fjórða færibreytuna. Notaðu `setMd(next_md, next_opt)` til að uppfæra efnið og `unmount()` við losun.

## Fleiri flæðrit í sama skjali

Hvert flæðrit er skrifað í sínum eigin `mermaid`-kóðablokki. Fyrsta flæðrið virkjar niðurhal skiljarans en hin flæðritin nota sömu hleðsluna. Meðan bíðast sýnir [Load](../Load/) á stað hvers flæðris. Greinar án flæðrita niðurhala ekki skiljarann.

Til dæmis geta tvö flæðritin hér að neðan notað sömu hnútanúmer án þess að hafa áhrif á hvort annað.

```mermaid
flowchart LR
  A[Breyta grein] ==>|Vista| B[Mynda síðu]
```

```mermaid
graph LR
  A[Opna síðu] ==>|Hlaða að þörfum| B[Sýna flæðrit]
```

Ef hleðsla einingar mistekst, ef grafategund er ekki studd eða ef engir hnútar eru í flæðriti, er viðeigandi frumkóðinn skilinn eftir. Eftir að efniviður er uppfærður eða íhlutur er fjarlægður, endurskrifa gamlar hleðsluverkefnir ekki nýja efniviðinn.

## Stiklar og útflutningar

- Sjálfgefinn útflutningur `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` festir skjáskjalalátið og skilar `[setMd, unmount]`. `setMd(next_md, next_opt)` skiptir út megininnihaldi og stillingum.
- `codeMount(host, code, lang)` gerir kleift að sérsníða kóðablokkir. `host` er staðgengilshnútur kóðablokkarins, `code` er kóðatextinn og `lang` er auðkenni tungumáls kjallans. Annað gildið í skilagildinu virkar sem afhugsunarfall. Ef þessu afturkalli er boðið upp á tekur það yfir alla kóðablokkir, þar á meðal flæðrit.
- `opt` tekur við vörpunarstillingum úr [markdown](https://webc.site/zh/ui/markdown), þar á meðal `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Valfrjált afturkall `onTitle(title)` fær fyrstu fyrsta stigs fyrirsögnina samstundis við fyrstu vörpun og í hvert skipti sem megininnihaldið er skipt út. Ef engin fyrirsögn er fyrir hendi fæst tómur strengur. Það má nota afturkallið beint til að uppfæra titil sprettiglugga.
- Ef aðeins þarf að lesa fyrirsögn og lýsigögn má innleiða `mdBrief` úr `@webc.site/ui/markdown.js` til að forðast að hlaða sniðmátum íhlutanna.
- Nafngreindur útflutningur `mdSplit(md_text = '')` sækir fyrstu `# ` fyrirsögnina sem stutta lýsingu og skilar `[brief, body, meta]`.
- Nafngreindur útflutningur `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` vörpar efnið beint á tiltekinn hnút og skilar hreinsunarfalli.
- Nafngreint útflutning `mdHydrate(root)`: hleður skiljara fyrir flæðrit og afritunartakka fyrir venjulega kóðablokkir á kyrrstæðum síðum. Afhugsunarfallið sem skilað er endurheimtir upprunalega hnútana.
