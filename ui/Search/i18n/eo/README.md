# Ĝenerala komandpanela serĉkomponento

Ronda serĉbutono kun malklara vitra efiko, akompanata de elŝpruca filtrpanelo; ĝi subtenas la klavkombinojn `/` kaj `Cmd+K`, supran-malsupran elekton per klavaro, kaj adaptiĝan aranĝon por la virtua klavaro de porteblaj aparatoj.

## Ekzemplo de uzo

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Unuklava kopiado de la komponento', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametroj kaj eksportoj

- La defaŭlta eksporto `Search(dom, listGet, pop_dom, onPick)`: ĝi alkroĉas la serĉbutonon kaj la ĝeneralajn klavkombinojn kaj redonas `unmount()`
- La nomita eksporto `searchOpen(pop_dom, listGet, onPick, onClose)`: ĝi rekte elŝprucigas la serĉpanelon kaj redonas funkcion por fermi ĝin
- `listGet`: subtenas arojn aŭ sinkronajn/asinkronajn funkciojn, kiuj redonas liston de formo `[name, brief, href?]`
