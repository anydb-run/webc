# Asynkroninen moduulien kiinnitys ja uudelleenlatauslaturi

Latausvaiheessa näytetään välittömästi [Load](../Load/), ja epäonnistumisen tapauksessa näytetään uudelleenkäynnistyspainike. Poiston jälkeen myöhässä saapuvat tulokset jätetään huomioimatta.

## Integroinnin keskeiset kohdat

Välttämättömät parametrit ovat host ja `loader(signal)`. Lataaja palauttaa moduulin, jonka oletusfunktio saa hostin ja voi palauttaa poistotoiminnon. Valinnainen `onReady()` suoritetaan aina, kun lataus onnistuu tai uudelleenkäynnistyspainike näytetään. `errTextGet()` palauttaa uudelleenyrityksen tekstin. Kun poistotoimintoa kutsutaan, myöhässä saapuvia moduuleja ei enää liitetä.

## Käyttöesimerkki

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Lataus epäonnistui, napsauta uudelleenlatausta'
)
```

## Parametrit ja palautusarvot

- `host`: kiinnityssäiliön solmu
- `loader`: Promise-palauttava moduulin lataustoiminto `() => import(...)`, jonka oletusviennin tulee olla `(dom) => unmount`
- `onReady`: valinnainen valmis-kutsu (kutsutaan onnistuneen kiinnityksen tai uudelleenlatauspainikkeen renderöinnin jälkeen)
- `errTextGet`: valinnainen virhetekstin hakutoiminto `() => string`
- Palauttaa `unmount()`-siivoustoiminnon, joka keskeyttää kesken olevan latauksen ja purkaa jo kiinnitetyn alinäkymän

## Moduulien ja datan samanaikainen lataus

`lazyView(host, load, render, failed?, onReady?, target?)` näyttää odotustilan erikseen varatussa kontissa. Jokaisella yrityksellä uusi `AbortSignal` siirretään `load`-parametrille. Onnistuttuaan kutsutaan `render(result)`, joka voi palauttaa siivousfunktion. Jos halutaan oma uudelleenkäynnistyspainike, välitetään `failed(button, host)`. `target` osoittaa solmun, joka merkitaan varatuksi.

[Box](../Box/):n renderöintikutsussa tehty `lazyDialog(card, load, render, failed?)`-kutsu asettaa dialogiin välittömästi fokusin ja merkitsee `aria-busy`:n. Dialogille luovutetaan palautettu siivousfunktio, jolloin pyyntö voidaan perua suljettaessa.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Kiinnitä tarpeen mukaan nykyiseen sisältöön

`lazyCached(host, un_li, [load, peek], render)` -toimintoa käytetään yhdessä [preload](../preload/)-toiminnon kanssa. Kun välimuistissa on jo sisältöä, se renderöidään synkronisesti. Ensimmäisen latauksen aikana eteneminen esitetään väliaikaisessa solmussa. Jos lataus epäonnistuu, uudelleenyrityksen napsauttaminen kutsuu lataustoimintoa uudelleen. Sijoita työnäkymien siivouskutsut samaan `un_li`-taulukoon, jotta ne vapautetaan yhdessä sivulta poistuttaessa. Jos välimuistia ei tarvitse lukea synkronisesti, voit käyttää suoraan `lazySlot(host, un_li, load, render)`-toimintoa.

## Rinnakkainen lataus

`lazyGroup(host, un_li, load_li, render)` kutsuu kaikki latausfunktiot samanaikaisesti ja käyttää niissä yhtä yhteistä latausilmoitusta. Kun kaikki tulokset ovat valmiit, `render` vastaanottaa tulokset taulukkona alkuperäisessä järjestyksessä. Jos latausfunktiot palauttavat tulokset synkronisesti, renderöinti tehdään välittömästi. Jos jokin kohde epäonnistuu, koko ryhmä voidaan ladata uudelleen. Yhdessä [loadCached](../preload/)-toiminnon kanssa jo onnistuneet tulokset voidaan hyödyntää uudelleen. Vapauttamisen jälkeen myöhässä saapuvat tulokset jätetään huomiotta.

`lazyCached`- ja `lazySlot`-toimintojen viimeinen valinnainen parametri `progress` on oletusarvoltaan `true`. Lisäsisältöön, joka ei vaikuta päätoimintoihin, voidaan antaa arvo `false` jättämään latausilmoitus pois; epäonnistumisen yhteydessä uudelleenyrityspainike näytetään silti.
