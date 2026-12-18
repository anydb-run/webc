# Modalt popupvindauge (støttar overlegg, lukkeknapp og lukking med Esc)

Sentrert modalt overlegg med matt glas-effekt, støttar tilpassa kortinnhald, lukking ved klikk på overleget og med `Esc`-snartast.

## Døme på bruk

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'tipsinnhald')
  $add(card, title)
  return () => {}
})
```

## Parametrarskildring

- `render(card, boxClose)`：monterer innhaldet i popup-vindauget og kan returnere ein oppryddingslukke
- monteringsmål for behaldaren, standard er `$root()`
- `cls`: ekstra klassenamn som blir lagde til rotelementet `.Box` (til dømes `Wide` for eit breitt popup-vindauge)
- `onClose`：varseleksjon som blir utløyst etter at popup-vindauget er lukka
- `closable`: Om lukking via overlegg, lukkeknapp og `Esc` er tillaten, standard `true`
