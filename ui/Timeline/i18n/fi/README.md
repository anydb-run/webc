# Vuosittain ryhmiteltyjen päivämääräkorttien aikajanavigointi

Blogilistauksiin ja versiolokeihin tarkoitettu ylös kiinnittyvä vuosittainen aikajanavigointi. Työpöytäversiossa se esitetään nestemäisen lasin korteilla ilman ulkoista varjoa ja `3px double` -valintakehyksellä; mobiilissa (`<= 860px`) se supistuu automaattisesti vaakasuuntaiseksi kiinnittyväksi liukukiskoksi ja sen mukana on `Side`-kokonaisarkistolaatikko. Tukee CSR-renderöintiä ja SSG-staattista hydraatiota.

## Käyttöesimerkki

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogi',
  [['2026', [['Moottorijulkaisu', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Staattisen DOMin progressiivinen hydraatio
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrit ja exportit

- Oletusexportti `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` palauttaa `{ setGroups, setActive, setTitle, unmount }`
- Nimetty exportti `timelineHydrate(root, pop_dom, onPick)` keskittää mobiilin korostetun kortin ja liittää arkistolaatikon laukaisinpainikkeeseen sekä palauttaa purkufunktion
