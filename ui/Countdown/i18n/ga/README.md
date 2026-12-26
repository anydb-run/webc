# Cuntas siar ciorclach

Gearrann an t-arc dubh de réir mar a théann an t-am thart, agus taispeántar líon na soicindí atá fágtha i lár an chiorcail. Is féidir é a chur in aice le téacs cnaipe nó é a úsáid ina aonar.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- Aiseolaíonn `Countdown(dom, onTick?)` feidhm tosaithe agus feidhm díshuiteála. Gairtear an cúlghairm láithreach nuair a thosaítear í, agus nuashonraítear í gach soicind ina dhiaidh sin; nuair a chríochnaíonn sí, gairtear `0` agus cuirtear an ciorcal i bhfolach.
- Glacann `init(seconds, end?)` leis an líon iomlán soicindí agus le stampáil ama roghnach don sprioc-am (i míleasoicindí). Mura soláthraítear an sprioc-am, tosaíonn an cuntas siar ón nóiméad reatha. Nuair a athbhunaítear cuntas siar atá ann cheana, cuir isteach an líon iomlán soicindí bunaidh agus an sprioc-am; coinneoidh an t-arc a dhul chun cinn reatha.
- Nuair a ghlaontar `init` arís, cuirtear an t-uaireadóir roimhe seo ina áit. Críochnaíonn `init(0)` láithreach; díscríobhann `unmount()` an t-uaireadóir agus baineann sé an ciorcal de.
