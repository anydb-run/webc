# Ukanda wa maendeleo wa kupakia wenye uonekano wa kuchelewa kwenye juu (unaunga mkono utendaji wa idempotent wa singleton na kuhesabu mikakati)

Onyesha ukanda wa maendeleo wa kupakia wenye uonekano wa kuchelewa kwenye juu ya dirisha la kuangalia; kwa chaguo-msingi unachelewa kwa milisecundo 200 ili kuepuka kung'aa kutoka kwa maombi ya haraka, na miito mingi ya mikakati hujumuishwa kiotomatiki kuwa ukanda mmoja wa maendeleo.

## Mambo muhimu ya kuunganisha

Kazi moja ya asenka inaweza kutoewa moja kwa moja `barRun(fn)`; kutimiza uhalishaji au kutoa kosa vitasimamisha usomaji wa muda. Wakati wa kuunganisha kwa mkono, kila mara `barStart()` inahitaji kuhifadhi `done` yake. Kwa mfano, toa `() => barStart()` kwa `setOnStart` ya [router](https://webc.site/zh/ui/router); router itaita ukifika mwishoni mwa usafiri huu.

## Mfano wa matumizi

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Vigezo na kutoa nje

- `barStart(delay_ms = 200, host = null)`: Huanzisha hesabu ya kupakia na kurejesha utendaji wa `done()` wa idempotent wa kumaliza; kuita `done()` mara kwa mara ni salama
- `barRun(fn, delay_ms = 200, host = null)`: Hufunga kazi ya asynchronous kiotomatiki kuwasha na kuzima ukanda wa maendeleo na kurejesha matokeo ya kazi
- `barDone(host)`: Himazia ukamilisho na kufuta ukanda wa maendeleo kwenye mwenyeji ulioainishwa
- `delay_ms`: Idadi ya milisecundo za kuchelewa uonekano; `0` inamaanisha kuonekana mara moja
- `host`: Nodi ya chombo cha kumfungia; chaguo-msingi ni `document.body`
- Kutoa nje kwa chaguo-msingi ni sawa na `barStart`
