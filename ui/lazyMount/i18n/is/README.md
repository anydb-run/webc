# Asýnkron uppsetning eininga og endurtilraunahleðslulið

Sýna [Load](../Load/) um leið og hleðslan hefst; sýna endurtilraunartakka við mistök. Eftir afmáun eru seint komin niðurstöður hunsaðar.

## Lykilatriði við að mæta inn

Nauðsynlegir stuðlar eru gestgjafinn og `loader(signal)`. Hleðslutækið skilar einingu; sjálfgefna fall einingarinnar tekur við gestgjafanum og getur skilað afmáunarfalli. Valfrjálsa `onReady()` er keyrt hvort heldur hleðsla takist eða endurtilraunartakki birtist. `errTextGet()` veitir texta fyrir endurtilraun. Eftir að afmáunarfallið er kallað festast seint komin einingar ekki lengur.

## Notkunardæmi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Hleðsla misheppnaðist, smelltu til að reyna aftur'
)
```

## Stiklar og afturköll

- `host`: uppsetningarnótt (gámhnútur)
- `loader`: hleðslufall einingar sem skilar Promise, `() => import(...)`, þarf að útflýta sjálfgefið `(dom) => unmount`
- `onReady`: valfrjátt lokafall (keyrir eftir vel heppnaðri uppsetningu eða myndun á endurtilraunartakka)
- `errTextGet`: valfrjátt villutextasækiefall `() => string`
- Skilar `unmount()`-hreinsifalli sem afbýtur ókláraða hleðslu og afmálar þegar uppsett undirsýnir

## Hleðsla eininga og gagna samtímis

`lazyView(host, load, render, failed?, onReady?, target?)` sýnir biðstöðu í sérstöku ílátum. Við hverja tilraun er nýr `AbortSignal` sendur í `load`. Við árangur er `render(result)` kallað; það getur skilað hreinsunarfalli. Til að nota sérsniðinn endurtilraunartakka skal senda inn `failed(button, host)`. `target` tilgreinir hnútinn sem merkir áskipstöðu.

Kallaðu `lazyDialog(card, load, render, failed?)` í afritunarfalli [Box](../Box/). Þá er sprettiglugginn einbeittur strax og merkt með `aria-busy`. Gefðu hreinsunarfallið sem skilað er til sprettigluggans svo beiðnin sé hætt þegar hann er lokaður.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Festið í fyrirliggjandi efni að þörfum krefst

`lazyCached(host, un_li, [load, peek], render)` er notað ásamt [preload](../preload/). Þegar gögnakassi er til staðar er sýnt samstundis, en við fyrstu hleðslu er framvinda sýnd í tímabundnum hnút. Ef hleðslan mistekst og smellt er á endurtaka er hleðslufallinu kallað aftur. Setjið hreinsifall undirsýnarinnar í sömu `un_li` svo allt sé leyst út þegar farið er af síðunni. Ef ekki þarf að lesa gögnakassa samstundis má beint nota `lazySlot(host, un_li, load, render)`.

## Samhliða innlestri

`lazyGroup(host, un_li, load_li, render)` kallar öll innlestrasföllin samtímis og notar einna innlestrasvísbendingu. Þegar allar niðurstöður liggja fyrir tekur `render` í móti útkomufylkinu í upprunalegri röð. Ef öll innlestrasföll skila samtímis er útkoman sýnd beint. Ef eitt lið tekst ekki má reyna allan hópinn aftur. Í samspili við [loadCached](../preload/) má endurnýta árangursríkar útkomur. Eftir afmáun er síðbúinni útkomu hunsað.

Í `lazyCached` og `lazySlot` hefur síðasti valfrjáls stikinn, `progress`, sjálfgefið gildið `true`. Fyrir viðbótarefni sem hefur ekki áhrif á aðalvirkni má setja `false` til að sleppa innlestrasvísbendingu; þegar mistök koma upp birtist endurtilraunartakki samt.
