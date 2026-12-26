# Ringa kontraŭtempigo

Nigra arko mallongiĝas laŭ la tempo, kaj en la centro montriĝas la restantaj sekundoj. Ĝi povas esti metita apud butona teksto aŭ uzata sendepende.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` redonas la startan funkcion kaj la muntforan funkcion. Ĉe starto ĝi tuj invokas la retrovokon, poste ĉiusekunde ĝisdatigas, kaj ĉe fino invokas la retrovokon kun `0` kaj kaŝas la ringon.
- `init(seconds, end?)` ricevas la tutan sekondonomburon kaj opcan finan tempomontrilon (en milisekundoj). Se la fina tempomontrilo estas preterlasita, la kontraŭtempigo komenciĝas de la nuna momento. Por daŭrigi ekzistantan kontraŭtempigon, transdonu la originan tutan sekondonomburon kaj la finan tempomontrilon; la arko konservos sian nunan progreson.
- Denova alvoko de `init` anstataŭigos la antaŭan kontraŭtempigon. `init(0)` tuj finas ĝin, kaj `unmount()` forigas la tempigilon kaj la ringon.
