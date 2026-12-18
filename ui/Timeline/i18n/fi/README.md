# Vuosittain ryhmiteltyjen päivämääräkorttien aikajanavigointi

Bloggauslistojen ja versiopäivitysten vuosikohtaiset päiväyskorttilistat; työpöydällä kiinnittyvä sivupalkki, kapeilla näytöillä (`<= 860px`) tavallinen sivun levyinen lista. Tukee CSR-renderöintiä ja SSG-staattista hydrataatiota.

## Käyttöesimerkki

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogi',
  [['2026', [['Moottorijulkaisu', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Portaallinen staattisen DOMin hydrataatio (kiinnitä tagialasvetovalikko suodattimeksi)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrit ja exportit

- Oletusarvoinen ulosvienti `Timeline(dom, title, group_li, onPick, extraRender)`: palauttaa `{ setGroups, setActive, setTitle, unmount }`
- Nimetty ulosvienti `timelineHydrate(root)`: hydratoi SSR:llä suoraruokkineen `.TagFilter`-alasvetovalikon `ui/TagFilter`-komponentiksi, piilottaa kortit, joiden `data-tag` ei vastaa, sekä tyhjät vuodet, palauttaa purkutoiminnon
