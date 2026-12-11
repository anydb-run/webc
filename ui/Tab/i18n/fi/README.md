# Välilehtien vaihtokomponentti (tukee saumattomia sisäkulmia ja pysyvyyttä)

Monialustainen välilehtipalkkikomponentti, joka tukee pelkkää navigointivaihtoa, funktionaalisia dynaamisia välilehtiä sekä saumattomia sisäkulmanäkymiä sisältöpaneelilla.

## Käyttöesimerkki

```js
const [setVal, setLabels, unmount] = Tab(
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
- Palauttaa `[setVal, setLabels, unmount]`: aktiivisen vaihtotoiminnon, paikallaan päivitettävän merkintätekstitoiminnon sekä siivoustoiminnon
