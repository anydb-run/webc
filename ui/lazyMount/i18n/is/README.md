# Asýnkron uppsetning eininga og endurtilraunahleðslulið

Algjörlega JS-ásýndar ósamhliða sandkassatengitæki sem sýnir sjálfkrafa hreint CSS-[Load](../Load/) hleðsluanímation meðan á tengingu stendur, ásamt því að meðhöndla samkeppnisafmörkun, villuöflun og birtu endurtilraunartakka fyrir kvikar `import()`-skrár, og endurheimtar lífhringi undirmódúla sjálfkrafa við afmáun.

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
