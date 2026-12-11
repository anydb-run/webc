# Malpeza kaj sekura Markdown-renderiga komponento

Renderigas Markdown-tekston al senkudraj kanvasaj kompostaj nodoj, filtradas danĝerajn ligilprotokolojn kaj enigas `Code`-kodblokojn kun kopibutonoj.

## Ekzemplo de uzo

```js
const [setMd, unmount] = Md(host, '# Titolo\n\nĈefa enhavo')
```

## Parametroj kaj eksportoj

- Defaŭlta eksporto `Md(dom, md_text)`: muntas dokumentan ujon kaj redonas `[setMd, unmount]`
- Nomita eksporto `mdSplit(md_text)`: elprenas la unuan linion `# ` kiel resumon, redonas `[brief, body]`
- Nomita eksporto `mdRender(host, md_text)`: rekte renderigas la enhavon al la indikita nodo kaj redonas purigan funkcion
- Nomu eksporton `mdHydrate(root)`: aŭtomate envolvu la statike renderigitan kodblok `pre.MdCode` per ujo kaj aldonu kopian butonon `Copy`, returnante la malŝargofunkcion
