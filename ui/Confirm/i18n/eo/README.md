# Atendu la konfirmon de la uzanto antaŭ ol plenumi la agon

Ĝi taŭgas por agoj, kiuj postulas plian konfirmon, ekzemple renovigi jetonon aŭ forigi registron. Klako sur «Konfirmi» redonas `true`; nuligo, premado de Esc, klako sur la superkovrilo aŭ sur la ferma butono malsupre redonas `false`. Post kiam la ŝprucfenestro fermiĝas kaj la origina fokuso restarigas, la vokanto decidas, ĉu iniciati la peton.

```js
if (await Confirm('Renovigi jetonon?')) await refresh()
```

## Nomu la butonojn laŭ la ago

```js
const accepted = await Confirm(
  'Forigi jetonon?',
  'Post forigo ĝi ne povas esti reakirita, kaj la ligitaj aplikaĵoj perdos sian alirrajton.',
  'Forigi jetonon',
  'Konservi'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` redonas `Promise<boolean>`. La titolo estas deviga; la klarigo estas kaŝita defaŭlte, kaj la butonoj defaŭlte montras «Konfirmi» kaj «Nuligi».
- Ĉiuj tekstoj estas montrataj kiel simpla teksto. Kiam la fenestro malfermiĝas, la fokuso estas sur la butono «Nuligi»; per Tab oni ŝanĝas inter la butonoj, kaj per Enter aŭ Spaco oni plenumas la nunan agon.
- Ĉiu voko atendas sendepende. Kiam fenestroj estas malfermitaj unu super la alia, Esc nuligas nur la plej supran.

## Ĝisdatigu la tekstojn kaj fermu anticipe

```js
const [result, init, close] = confirmOpen('Forigi jetonon?')
init('Forigi jetonon?', 'Post forigo ĝi ne povas esti reakirita.', 'Forigi', 'Konservi')
```

- Voku `init(title, detail?, accept?, cancel?)` en la `$i18n`-revenfunkcio de la paĝo por ĝisdatigi la tekstojn surloke kaj konservi la fokuso. La defaŭltaj butonaj tekstoj ĝisdatiĝas laŭ la lingvo.
- Kiam la paĝo estas malŝargata, voku `close()` nur por nuligi ĉi tiun konfirmon; ripeta voko havas nulan efikon. La redona valoro de `await result` estas sama kiel tiu de `await Confirm(...)`.
- Kiam la [Box](https://webc.site/zh/ui/Box)-aranĝo estas mem disponita, `confirmMount(card, done)` redonas `[init, unmount]`. Klako sur butono vokus `done(true)` aŭ `done(false)`; la ekstera nivelo administras la fermadon kaj la malŝargon.
