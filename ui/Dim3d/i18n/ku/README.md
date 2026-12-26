# Qata serê nîşana pîvanên rûbernameya endezyariyê

Qatek vektorî ya li ser rûbera xêzkirina WebGPU ji bo nîşandana hejmarî ya dem-bas. Li ser ekranên bilind-rastî zelal dimîne, bê veqetandina zêde ya bîra xêz û şîner, piştî vekişandina rûmetrê qada lêva bi-xwe xelas dibe.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` qutara qata serê dî; `spec_li` rêze ya tûpelên nîşanê `[x, y, value_units, align, prefix]`, li ku `align` giringa `0` (baskirina çep), `1` (nîvîn), `2` (baskirina rast), `prefix` ne-hewce ye (wek nîşana dîametrê `Ø `).
- Vebijêr `opt`: `span` (dirêjahiya aliyê çarçoveya dîtinê, bi-berfirehî `128`), `font_size` (mezinahiya pîva nûsar ya SVG, bi-berfirehî `3.25`), `ink` (rêza RGB ya normalizekirî), `flip_y` (ma tewereya Y bi ser ve vegere ji bo hevgirtina WebGPU ya ser-wek-pozîtîf, bi-berfirehî `true`), `count` (ma bi pêşketinê hejmarê digere, bi-berfirehî `true`), `slide` (veguhastina lêçûnê, bi-berfirehî `1.6`), `decimals` (hejmara xanên dehsalî, bi-berfirehî `2`).
- `update(prog_li, unit?, alpha?)`: Li gorî pêşketina `0..1` a her tîk û faktora pîvana dem-bas hejmar û cih nû dike; dema pêşketin nêzîkî `1` be, bi-xwe ber bi nirxa dawî ya rast ve dikişe, dema guherîn tune be nivîsandina DOM derbas dike; dîtina ka vê çarçove guherîn çêbû an na vedigere.
- Mercên sînorî: paşgira yekeyê nîşan nade, xanên wek-berev bi kar tîne ji bo paşguhkirina lêkînên hejmarê; dema şefaftiya hemû nîşanan ne ji `0.002` zêdetir be, qada `<svg>` bi-xwe derdikeve; `unmount()` dikare ji nû ve were bixwazin bêyî guherîna encamê.
