# Lette behaldar for virtuelt overlagda rullingstav

Gøym dei innbygde rullingstavane og teikn flytande, trekkjande spakar langs begge akser.

## Bruksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar og returverdiar

- `dom`：vertnoder med fast høgd eller breidd
- `axis`：Rulleretning, `'v'` (vertikalt) eller `'h'` (horisontalt)
- legg til eit stilklasse-namn
- Returnerer `[inner, sync, unmount]`: innhaldskontainar, funksjon for å rekalkulere storleik og funksjon for å destruere
