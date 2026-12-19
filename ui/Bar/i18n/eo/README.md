# Supra ŝarĝa progresbaro, prokrastite aperanta (subtenante unuecan idempotentecon kaj konkurencan nombradon)

Montras prokrastite aperantan ŝarĝan progresbaron ĉe la supro de la vidkampo; la defaŭlta prokrasto estas 200 ms por eviti ekbrilon pro rapidaj petoj, kaj pluraj samtempaj alvokoj estas aŭtomate kunigitaj en unu progresbaron.

## Ĉefaj punktoj por konekto

Unuopa asinkrona tasko povas rekte transdoni al `barRun(fn)`; ĉe la fino de la ekzekuto aŭ ĉe eraro la tempomezurado ĉesos. Dum mana konekto, ĉiufoje kiam oni vokas `barStart()`, neceszas konservi sian propran `done`. Ekzemple, transdonu `() => barStart()` al la `setOnStart` de [rutilo](https://webc.site/zh/ui/router); la rutilo vokos ĝin ĉe la fino de la nuna navigado.

## Ekzemploj de uzo

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametroj kaj eksportoj

- `barStart(delay_ms = 200, host = null)`：komencas unu ŝarĝan nombradon kaj redonas idempotentan finfunkcion `done()`; ripetata alvoko de `done()` estas sekura
- `barRun(fn, delay_ms = 200, host = null)`：envolvas asinkronan taskon, aŭtomate komencas kaj haltigas la progresbaron, kaj redonas la taskrezulton
- `barDone(host)`：devige finas kaj forigas la progresbaron ĉe la specifita gastiganto
- `delay_ms`：la prokrasta daŭro en milisekundoj ĝis apero; `0` signifas tujan aperon
- `host`：la nodon de la gastiga ujo, defaŭlte `document.body`
- La defaŭlta eksportado estas sama kiel `barStart`
