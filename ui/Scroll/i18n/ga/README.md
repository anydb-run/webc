# Comhpháirt éadrom de chomhdhéanadh scrollbharra fhíorúil fhorleagtha

Folaítear na scrollbharraí dúchasacha agus tarraingítear sleamhnáin tarraingthe ar snámh ar an dá ais, cothrománach agus ingearach.

## Sampla úsáide

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraiméadair agus luachanna ar ais

- nóid ósta an fhréamhchreathaigh le hard nó leithead socraithe
- `axis` treo scrolláid, `'v'` (ingearach) nó `'h'` (cothrománach)
- `cls`：ainm rang stíle breise
- `[inner, sync, unmount]` a thabhairt ar ais: comhpháirt ábhair, feidhm chun an méid a athrú agus feidhm scriosta
