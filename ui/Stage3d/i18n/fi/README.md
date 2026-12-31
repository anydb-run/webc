# Kolmiulotteinen kankaan ja statinen varakuva

Oletuksena WebGPU käynnistetään suoraan, varauskuvaa ei renderöidä eikä aikakatkaisua aseteta. Vain kun dynaamiset efektit on himmennetty, WebGPU ei ole käytettävissä, alustus tai piirto epäonnistuu tai laite on menetetty, JS:n avulla lisätään dynaamisesti `<img class="StageFallback">`, joka poistetaan automaattisesti ensimmäisen kehyksen palaututtua.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS:n `import`-lauseella tuotu staattinen varalta varattu SVG-osoite. CSS ei enää käytä `::before`-seudotavuetta eikä `--stage-image`-muuttujaa.

- `poseMake()`: Luo tämän instanssin animaatiotilan.
- `render(device, canvas, pose)`: Palauttaa asynkronisesti `[draw, stop, drop]`. Kun ruutua ei voida lähettää, `draw(force, rect)` palauttaa `false`; `drop()` voi vapauttaa tilapäiset renderöintiliitteet lepovaiheessa.
- `animate(host, pose, frame, hide, connect)`: Sitoo ajokylvyn ja syötteen sekä palauttaa siivousfunktion. Kun `frame(force, rect, idle)` palauttaa väärän, tämä kehys palauttaa `SKIP`, lepokehys palauttaa `STOP`; `hide?.()` käytetään synkroniseen nollaukseen, kun poistutaan näkyalueesta, sivu piilotetaan tai dynaamiset vaikutukset heikennetään.
- `companion`: Valinnainen kumppanimaalapinta (esim. [3D-tunniste](../../../Word3d/i18n/zh/README.md)), joka vastaanottaa `(device, host, pose)` ja palauttaa `[sync, release, reset, connect, rest]` (kaksi viimeistä voidaan jättää pois). Kumppanimaalapinnan epäonnistuessa pääanimaatio jatkaa toimintaa.
- Jos dynaamisten vaikutusten heikentäminen on käytössä ensimmäisen kerran liitettäessä, komponentti ei pyydy laitteetta, vaan alustus tapahtuu vasta, kun dynaamiset vaikutukset palautetaan. Jos laite ei ole käytettävissä, alustus epäonnistuu, piirrossa ilmenee poikkeama tai laite menetetään, staattinen kuva säilytetään eikä automaattista uudelleenyritystä tehdä.
- Palauttaa idempotentin purkufunktion `unmount()`, eikä purku asynkronisen alustuksen aikana käynnistä enää silmukkaa.

## Skenan lataaminen tarpeen mukaan

Etusivun näkymässä tuodaan `Stage3d/lazy.js`-moduulista `lazyStage`. Piirturin, verkon ja varjostimen tuonnit sijoitetaan skenaariomoduuliin, jonka oletusvientinä on kiinnitysfunktio, joka ottaa vastaan säiliön ja palauttaa purkufunktion. Näkymä tuottaa staattiset asettelutyylit etukäteen.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Jos selain ei tue WebGPU:ta tai käyttäjä on heikentänyt dynaamisia vaikutuksia, näytetään vain varakuva. Kun dynaamiset vaikutukset palautetaan, skenaarion lataus alkaa. Jos tuonti epäonnistuu, varakuva säilyy; jos tuonti valmiintuu vasta purkamisen jälkeen, se ei käynnistä animaatiota.
