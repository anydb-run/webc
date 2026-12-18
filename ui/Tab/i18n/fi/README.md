# Välilehtien vaihtokomponentti (tukee saumattomia sisäkulmia ja pysyvyyttä)

Monialainen välilehtipalkkikomponentti, joka tukee pelkkää navigointivaihtoa, mukautettua välilehtien renderöintiä sekä saumattomia, sisältöpaneelilla varustettuja sisäkulmaisia välilehtinäkymiä.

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
- `item_li`: Välilehtien määritystaulukko `[[val, label, renderPanel?, labelRender?], ...]`, jossa `label` on aina merkkijono ja `labelRender(btn)` liittämistä mukautettua sisältöä painikkeeseen.
- `active_val`：oletuksena valitun kohdan arvo
- `onChange(val)`：Kutsu, joka käynnistyy valitun kohdan muuttuessa
- `store_key`: valinnainen `localStorage`-tallennuksen avainnimi
- Palauttaa `[setVal, setLabels, unmount]`: aktiivisen vaihtofunktion, sijainnin perusteella välilehden tekstin päivittävän funktion `setLabels([label, ...])` sekä siivousfunktion.
