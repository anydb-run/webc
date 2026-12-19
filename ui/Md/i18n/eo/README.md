# Malpeza kaj sekura Markdown-renderiga komponento

Renderigas Markdown-tekston al senkudraj kanvasaj kompostaj nodoj, filtradas danĝerajn ligilprotokolojn kaj enigas `Code`-kodblokojn kun kopibutonoj.

## Ĉefaj integraj punktoj

Transdonu la ujon kaj la Markdown-tekston por montri la ĉefan enhavon; kodblokoj kaj la kopibutono estas montitaj de la komponanto. Se la vokanto jam generis statikan HTML-on, uzu `mdHydrate(root)` por transpreni la kodblokojn kaj eviti duoblan rendiradon de la ĉefa enhavo.

## Ekzemplo de uzo

```js
const [setMd, unmount] = Md(host, '# Titolo\n\nĈefa enhavo')
```

La koda teksto tuj aperas. Kiam kodbloko estas renkontata, `Code` kaj `Copy` estas ŝargataj; dum la atendado, malgranda `Load` montriĝas supre dekstre. Eĉ se la ŝargo malsukcesas, la teksto ankoraŭ povas esti elektita mane. Kreu rendirajn opciojn per `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) kaj transdonu ilin kiel la kvaran parametron. Voku `setMd(next_md, next_opt)` por ĝisdatigi la enhavon kaj `unmount()` por malmunti.

## Parametroj kaj eksportoj

- La defaŭlta eksporto `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: montas la dokumentan ujon kaj returnas `[setMd, unmount]`. `setMd(next_md, next_opt)` anstataŭigas la ĉefan enhavon kaj la opciojn.
- `codeMount(host, code, lang)` ebligas personecigi kodblokojn. `host` estas la rezervloka nodo por la kodbloko, `code` estas la koda teksto, kaj `lang` estas la lingvo-identigilo de la fenco. La dua elemento de la revena valoro funkcias kiel malmunta funkcio. Se preterlasita, la enkonstruitaj `Code` kaj kopibutono estas uzataj.
- `opt` akceptas la rendirajn opciojn de [markdown](https://webc.site/zh/ui/markdown), inkluzive de `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` kaj `font_url`.
- La opcia revenkribo `onTitle(title)` ricevas la unuan ununivelan titolon ĉe la unua rendirado kaj ĉiufoje kiam la ĉefa enhavo estas anstataŭigita. Se ne ekzistas titolo, ĝi ricevas malplenan ĉenon. Ĝi povas esti rekte uzata por ĝisdatigi la titolon de la pop-upa fenestro.
- Se necesas nur legi la titolon kaj la metadatumojn, importu `mdBrief` el `@webc.site/ui/markdown.js` por eviti ŝargi la stilojn de la komponanto.
- La nomita eksporto `mdSplit(md_text = '')`: eltiras la unuan `# ` titolon kiel resumon kaj returnas `[brief, body, meta]`.
- La nomita eksporto `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: rekte rendiras la enhavon al la indikita nodo kaj returnas purigan funkcion.
- Nomu eksporton `mdHydrate(root)`: aŭtomate envolvu la statike renderigitan kodblok `pre.MdCode` per ujo kaj aldonu kopian butonon `Copy`, returnante la malŝargofunkcion
