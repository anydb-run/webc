# Pêşî piştrastkirina bikarhênerê wergirtin, paşê karê pêk bînin

Ji bo karên ku hewceyê piştrastkirina din in, wek nûkirina tokenê an jêbirina tomaran, guncaw e. Bi klîkkirina piştrastkirinê `true` vedigere; betalkirin, pêlkirina Esc, klîkkirina perdeyê an bişkojka girtinê ya jêrîn hemû `false` vedigerin. Piştî ku pencere tê girtin û fokusa berê vedigere, aliyê bangker biryar dide ka daxwaz were şandin an na.

```js
if (await Confirm('Nûkirina tokenê?')) await refresh()
```

## Bişkojkan li gorî karê wan binav bikin

```js
const accepted = await Confirm(
  'Jêbirina tokenê?',
  'Piştî jêbirinê nayê vegerandin; sepanên têkildar destyê xwe yê aksesê winda dikin.',
  'Tokenê jêbirin',
  'Bihêle'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` `Promise<boolean>` vedigere. Sernav mecbûrî ye; ravekirin bi xweber veşartî ye, û bişkojk bi xweber «Piştrast bike» û «Betal bike» nîşan didin.
- Hemû nivîs wek nivîsa sade tên nîşandan. Dema ku tê vekirin, fokus li ser bişkojka betalkirinê ye; bi Tab bişkojkan biguhezînin, bi Enter an valahiyê karê heyî pêk bînin.
- Her bangkirin bi serê xwe li bendê dimîne. Dema ku pencere bi awayê hevserûhev tên vekirin, Esc tenê ya herî jorîn betal dike.

## Nivîsan nû bikin û pêşwext bigirin

```js
const [result, init, close] = confirmOpen('Jêbirina tokenê?')
init('Jêbirina tokenê?', 'Piştî jêbirinê nayê vegerandin.', 'Jêbirin', 'Bihêle')
```

- Di fonksiyona vegerandina `$i18n` a rûpelê de `init(title, detail?, accept?, cancel?)` bang bikin; ev yek nivîsan li cihê xwe nû dike û fokus diparêze. Bi xweber, nivîsên bişkojkan li gorî ziman tên nûkirin.
- Dema ku rûpel tê rakirin, `close()` bang bikin; ev tenê vê piştrastkirinê betal dike û bangkirinên dubare bandorê nake. Nirxa vegerandina `await result` bi ya `await Confirm(...)` re wekhev e.
- Dema ku hûn şêweya [Box](https://webc.site/zh/ui/Box) bi awayekî xweser diafirînin, `confirmMount(card, done)` `[init, unmount]` vedigere. Bi klîkkirina bişkojkan `done(true)` an `done(false)` tê bangkirin; girtin û rakirin ji aliyê qata derve ve tên rêvebirin.
