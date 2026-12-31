# Bíddu eftir staðfestingu notanda áður en aðgerð er framkvæmd

Hentar fyrir aðgerðir sem krefjast frekari staðfestingar, svo sem endurnýjun aðgangstengla og eyðingu skráa. Ef staðfestingu er smellt á er `true` skilað; ef staðfestingu er hætt við, smellt er á Esc, smellt er á yfirbygginguna eða loka-hnappinum neðst er `false` skilað. Að sprettiglugginum lokið og upphafleg áhersla endurheimt ákveður kallandinn hvort beiðni eigi að senda.

```js
if (await Confirm('Endurnýja aðgangstengil?')) await refresh()
```

## Taktu hnappana eftir aðgerðinni

```js
const accepted = await Confirm(
  'Eyða aðgangstengli?',
  'Eftir eyðingu er ekki hægt að endurheimta. Tengdar umsóknir missa aðgangsréttindi.',
  'Eyða aðgangstengli',
  'Halta'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` skilar `Promise<boolean>`. Titillinn er skyldugur, lýsingin er falin sem staðall og hnapparnir birtast sem „Staðfesta" og „Hætta við".
- Allur texti er sýntur sem hreint texta. Þegar glugginn opnast er áherslan á hnappinn „Hætta við". Notaðu Tab til að skipta milli hnappa og Enter eða bilbil til að framkvæma núverandi aðgerð.
- Hvert kall bíður sjálfstætt. Þegar fleiri gluggar eru opnaðir saman hefur Esc aðeins áhrif á efsta.

## Uppfærðu texta og lokaðu fyrir fram

```js
const [result, init, close] = confirmOpen('Eyða aðgangstengli?')
init('Eyða aðgangstengli?', 'Eftir eyðingu er ekki hægt að endurheimta.', 'Eyða', 'Halta')
```

- Í `$i18n`-afturkallinu á síðunni skaltu kalla `init(title, detail?, accept?, cancel?)` til að uppfæra textann á staðnum og halda áherslunni. Staðlaðir hnappatextar uppfærast með tungumáli.
- Þegar síðan er afhent skaltu kalla `close()`; það hættir aðeins þessari staðfestingu og endurkallar hafa engin áhrif. Skilagildi `await result` er hið sama og `await Confirm(...)`.
- Þegar sérsniðin [Box](https://webc.site/zh/ui/Box)-uppsetning er notuð skilar `confirmMount(card, done)` `[init, unmount]`. Smellur á hnapp kallar `done(true)` eða `done(false)`; ytri hlutinn sér um lokun og afhelmingu.
