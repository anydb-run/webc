# Shiriti i progresit të rifreskimit në majë me shfaqje të vonuar (mbështet idempotencën e monodetit dhe numërimin konkurrent)

Shfaq shiritin e progresit të ngarkimit me vonesë në majë të dritares; vonesa e paracaktuar është 200 milisekonda për të shmangur shkëlqimin e kërkesave të shkurtra, ndërsa thirrjet e shumta konkurrente bashkohen automatikisht në të njëjtin shirit progresi.

## Pika kryesore për integrimin

Një detyrë e vetme asinkrone mund t'i dorëzohet drejtpërdrejt `barRun(fn)`; pavarësisht nëse përfundon ose hedh një gabim, numërimi i kohës ndalet. Kur integroni manualisht, çherë që thirrni `barStart()` duhet të ruani `done`-in tuaj. Për shembull, i jepni `() => barStart()` metodës `setOnStart` të [ruterit](https://webc.site/zh/ui/router); ruteri do ta thërrajë atë në fund të lundrimit aktual.

## Shembull përdorimi

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrat dhe eksportet

- `barStart(delay_ms = 200, host = null)`: fillon një numërim ngarkimi dhe kthen funksionin idempotent `done()` për përfundimin; thirrjet e përsëritura të `done()` janë të sigurta
- `barRun(fn, delay_ms = 200, host = null)`: mbështjell një detyrë asinkrone, aktivizon dhe çaktivizon automatikisht shiritin e progresit dhe kthen rezultatin e detyrës
- `barDone(host)`: përfundon me forcë dhe heq shiritin e progresit nga hosti i caktuar
- `delay_ms`: vonesa në milisekonda para shfaqjes; `0` do të thotë shfaqje e menjëhershme
- `host`: nyja e enëzuesit ku mbahet shiriti; vlera e paracaktuar është `document.body`
- Eksporti i paracaktuar është i njëjtë me `barStart`
