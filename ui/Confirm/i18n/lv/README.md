# Gaidīt lietotāja apstiprinājumu pirms darbības izpildes

Der atjaunināšanas žetoniem, ierakstu dzēšanai un citām darbībām, kurām nepieciešams atkārtots apstiprinājums. Noklikšķinot uz apstiprināšanas, tiek atgriezta `true`; atcelšana, taustiņa Esc nospiešana, noklikšķināšana uz aizkara vai apakšējās aizvēršanas pogas atgriež `false`. Kad uznirstošais logs ir aizvērts un fokuss atjaunots, izsaukējs pats lemj, vai iesniegt pieprasījumu.

```js
if (await Confirm('Atjaunināt žetonu?')) await refresh()
```

## Nosaukt pogas atbilstoši darbībai

```js
const accepted = await Confirm(
  'Dzēst žetonu?',
  'Pēc dzēšanas žetons nav atjaunojams, un ar to saistītās lietotnes zaudēs piekļuvi.',
  'Dzēst žetonu',
  'Paturēt'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` atgriež `Promise<boolean>`. Virsraksts ir obligāts; apraksts pēc noklusējuma ir paslēpts, un pogas pēc noklusējuma ir „Apstiprināt" un „Atcelt".
- Visi teksti tiek parādīti kā vienkāršais teksts. Atverot logu, fokuss atrodas uz pogas „Atcelt"; ar Tab var pārslēgties starp pogām, bet ar Enter vai atstarpes taustiņu izpildīt pašreizējo darbību.
- Katrs izsaukums tiek gaidīts neatkarīgi. Atverot logus pārklājoties, Esc atceļ tikai augšējā loga darbību.

## Atjaunināt tekstus un aizvērt logu pirms laika

```js
const [result, init, close] = confirmOpen('Dzēst žetonu?')
init('Dzēst žetonu?', 'Pēc dzēšanas žetons nav atjaunojams.', 'Dzēst', 'Paturēt')
```

- Lappuses `$i18n` atgriezeniskajā izsaukumā izsauciet `init(title, detail?, accept?, cancel?)`, lai vietā atjauninātu tekstus un saglabātu fokusu. Pogu noklusējuma teksti tiek atjaunināti atbilstoši valodai.
- Lappusei tiek iznīcināta, izsauciet `close()`, lai atceltu tikai šo apstiprinājumu; atkārtota izsaukšana neko neietekmē. `await result` atgrieztā vērtība ir tāda pati kā `await Confirm(...)`。
- Pielāgojot [Box](https://webc.site/zh/ui/Box) izkārtojumu, `confirmMount(card, done)` atgriež `[init, unmount]`. Noklikšķinot uz pogas, tiek izsaukts `done(true)` vai `done(false)`, un aizvēršanu un iznīcināšanu pārvalda ārējais kods.
