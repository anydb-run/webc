# Asynkroninen moduulien kiinnitys ja uudelleenlatauslaturi

Puhdas JS:n asynkroninen hiekkalaatikkomonteerityökalu, joka näyttää monteerauksen aikana automaattisesti puhtaalla CSS:llä toteutetun [Load](../Load/)-latausanimaation sekä käsittelee dynaamisten `import()`-kutsujen kilpailutilanteiden peruutuksen, virheiden käsittelyn ja uudelleenkäynnistyspainikkeen renderöinnin. Purkamisen yhteydessä se vapauttaa automaattisesti alimoduulien elinkaaren resurssit.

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
