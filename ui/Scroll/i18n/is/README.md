# Léttur gildur yfirlagshólf fyrir rúllustiku

Dular innbyggða rúllustiku og teiknar flotandi, dreganlegan skrunhnapp í lárétt og lóðrétt.

## Lykilatriði við innlimkun

Úthlutaðu gestgjafa að fletanlegri hæð eða breidd fyrst og hengdu síðan undirinnihaldið í `inner` sem skilað er. Eftir ósamhliða innslátt eða eyðingu efnis, eða þegar efni breytist úr falið í sýnilegt, skaltu kalla `sync()` til að uppfæra flettilistann. Við afmáningu, hreinsaðu fyrst undirinnihaldið og kallaðu síðan `unmount()`.

## Notkunardæmi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Stiklar og endurgildi

- `dom`: Ytri geymsluhnútur með föstu hæð eða breidd
- `axis`: Skrunstefna, `'v'` (lodrétt) eða `'h'` (lárétt)
- `cls` er viðbótastílflokkur. Fyrir lóðréttar listar með ófastri hæð, svo sem fellilista, má nota `Scroll(container, 'v', 'Fit')` og stilla `max-height` á rót flettióseiningarinnar `.Scroll.V.Fit`. Þegar innihaldið er lítið þjappast hæðin að innihaldinu, en þegar hámark er farið yfir er pláss fyrir flettilistann gætt sjálfkrafa.
- Returnar `[inner, sync, unmount]`: innihaldsgáma, fall til að endurreikna stærð og eyðingarfall
- Þegar þörf er fyrir að fylgjast með flettingu, staðsetningu eða endurstillingu, notfærðu nafngreint útflutningið `scrollView(inner)` til að fá raunverulega flettióseininguna.
