# Demjimêra paşve ya xelekî

Kevana reş bi derbasbûna demê kurt dibe û di navenda xelekê de hejmara saniyeyên mayî tê nîşandan. Dikare li kêleka nivîsa bişkokê were danîn an jî bi serê xwe were bikaranîn.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` fonksiyona destpêkirinê û fonksiyona rakirinê vedigere. Dema destpêkirinê yekser paşve-tevbigerîn tê gazîkirin, paşê her saniyeyekê tê nûkirin; di dawiyê de `0` tê gazîkirin û xelek veşêr dibe.
- `init(seconds, end?)` hejmara giştî ya saniyeyan û, heke were diyarkirin, demjimêra dawiyê (bi mîlîçirkeyan) werdigire. Heke demjimêra dawiyê neyê diyarkirin, demjimêr ji niha ve dest pê dike. Ji bo bidomandina demjimêreke heyî, hejmara giştî ya berê ya saniyeyan û demjimêra dawiyê derbas bikin; kevan dê pêşveçûna xwe ya heyî biparêze.
- Gazîkirina din a `init` demjimêra berê diguherîne. `init(0)` yekser dawî lê tîne, `unmount()` jî demjimêrê paqij dike û xelekê radike.
