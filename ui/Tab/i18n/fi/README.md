# Välilehtien vaihtokomponentti (tukee valinnaisia paneeleja ja paikallista pysyvää tallennusta)

Monialustainen välilehtipalkkikomponentti, joka tukee sekä pelkkiä navigointivälilehtien vaihtoja että välilehtinäkymiä, joissa on sisältöpaneeli.

## Käyttöesimerkki

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametrit ja palautusarvot

- `dom`: isäntäsolmun liittäminen
- `item_li`: Tagien määritystaulukko `[[val, label, renderPanel?], ...]`, jossa `label` voi olla merkkijono tai funktio
- `active_val`：oletuksena valitun kohdan arvo
- `onChange(val)`：Kutsu, joka käynnistyy valitun kohdan muuttuessa
- `store_key`: valinnainen `localStorage`-tallennuksen avainnimi
- Palauttaa `[setVal, unmount]`: aktiivisen vaihtotoiminnon ja siivoustoiminnon
