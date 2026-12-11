# Ĝenerala komandpanela serĉkomponento

Ronda serĉbutono kun malklara vitro-efiko kun elŝpruciga filtrila panelo, kiu subtenas la klavkombinojn `/` kaj `Cmd+K`, aŭtomate ĝisdatigas la serĉdatumbazon sen refreŝigo dum lingvŝanĝo, elekton per la supraj kaj malsupraj klavoj, kaj adaptan aranĝon al la virtua klavaro de poŝtelefonoj.

## Ekzemplo de uzo

```js
// Maniero unu: transdonu (lang) => listŝargilon, kiu aŭtomate ĝisdatigas la datumojn sen refreŝigo dum lingvŝanĝo
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Maniero du: kun $i18n aktive sendu la plej novan liston (efikiĝas tuj dum la panelo estas malfermita)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametroj kaj eksportoj

- Defaŭlte eksportas `Search(dom, source, pop_dom, onPick)`: montas la serĉbutonon kaj la tutmondajn klavkombinojn, kaj redonas `[setList, unmount]`
- Nome eksportas `searchOpen(pop_dom, source, onPick, onClose)`: rekte elŝprucigas la serĉpanelon kaj redonas la fermofunkcion
- `source`: subtenas listaran aŭ `[name, brief, href?]` aŭ dinamikan ŝargofunkcion `(lang) => list | Promise<list>`
