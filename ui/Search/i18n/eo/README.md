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

// Metodo 2: kun $i18n aktive puŝi la plej novan ŝarĝan funkcion (efikas tuj dum la panelo estas malfermita)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametroj kaj eksportoj

- La defaŭlta eksporto `Search(dom, source, pop_dom, onPick)` muntas la serĉbutonon kaj globalajn klavkombinojn, kaj redonas `[setList, unmount]`; `setList(nextSource)` same akceptas ŝarĝan funkcion
- Nomita eksporto `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` rekte malfermas la serĉpanelon kaj redonas funkcion por fermi ĝin
- `source(lang)`: ŝarĝa funkcio, kiu redonas liston `[name, brief, href?]` aŭ Promeson; ĝi estas aŭtomate denove alvokata kiam la lingvo ŝanĝiĝas
