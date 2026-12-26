# Välilehtien vaihtokomponentti (tukee saumattomia sisäkulmia ja pysyvyyttä)

Monialainen välilehtipalkkikomponentti, joka tukee pelkkää navigointivaihtoa, mukautettua välilehtien renderöintiä sekä saumattomia, sisältöpaneelilla varustettuja sisäkulmaisia välilehtinäkymiä.

Kun tarvitaan vain lyhyitä alleviivaustunnisteita, käytä [TabLine](https://webc.site/zh/ui/TabLine). Molemmat jakavat valintatilan ja näppäimistötoiminnot. Vasen ja oikea nuolinäppäin vaihtavat välilehtiä kiertäen, ja `Home` sekä `End` siirtävät valinnan alkuun tai loppuun.

## Integroinnin avainkohdat

Jokaiselle kohteelle on annettava vähintään arvo ja tunniste. Jos sisältöä tarvitaan mukautettuna, välitä myös `renderPanel(panel)` ja `labelRender(button)`. Kun arvo muuttuu, `setVal(value)` käynnistää oletusarvoisesti `onChange(value)`. Jos haluat synkronoida vain käyttöliittymän, käytä `setVal(value, false)`. Poiston yhteydessä kutsu `unmount()`.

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
- Kuudes parametri `lazy` on oletusarvoisesti `false`. Kun sille välitetään `true`, `renderPanel` suoritetaan vasta, kun paneeli valitaan ensimmäistä kertaa. Kun käyttäjä siirtyy pois ja palaa, jo syötetty sisältö säilyy. Jos tarvitaan asynkronista latausta, paneelin callback voi palauttaa suiraan [lazyMount](../lazyMount/)-toiminnon siivousfunktion.
- Palauttaa `[setVal, setLabels, unmount]`: aktiivisen vaihtofunktion, sijainnin perusteella välilehden tekstin päivittävän funktion `setLabels([label, ...])` sekä siivousfunktion.
