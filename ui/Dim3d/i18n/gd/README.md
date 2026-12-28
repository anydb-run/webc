# Còmhrag Aonadan Tomhais air Dreach Innleireachd

Còmhrag vectair a sheallaidh aonadan àireamhach fìor-ùine a tha a' co-obrachadh ri plèana càraidh WebGPU. A' cumail soilleir air scrionaichean àird-shoilleireachd, gun chosgais cuimhne teacsar no gineadair a bharr, a' toir air falbh nodan gu fèin-ghluasadach às deidh dhan rèimh a bhith air a tharraing air ais.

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

- `Dim3d(host, spec_li, opt?)`: is e `host` an t-àidsean a bheir an còmhrag; is e `spec_li` earràidh tuinn anan tomhais `[x, y, value_units, align, prefix]`, far a bheir `align` luach `0` (cothromachadh clì), `1` (cothromachadh meadhanach), `2` (cothromachadh deas), agus tha `prefix` roghnach (m.e. comharra trast-thomais `Ø `).
- Roghainnean `opt`: `span` (fad taobh a' bhogsa-seallaidh, àbhaisteach `128`), `font_size` (meud cruth-clò ann an aonadan cleachdaiche SVG, àbhaisteach `3.25`), `ink` (earràidh nòrmaichte RGB), `flip_y` (a bheil an axis Y a' tionndadh gus co-aontachadh ri WebGPU far a bheil suas deimhneach, àbhaisteach `true`), `count` (a bheil cunnt sgrùlaichte a-rèir adhart, àbhaisteach `true`), `slide` (eas-dhàimh sleamhnachaidh, àbhaisteach `1.6`), `decimals` (àireamh figearan deicheach, àbhaisteach `2`).
- `update(prog_li, unit?, alpha?)`: a' ùrachadh nan àireamhan agus nan suidheachaidhean a-rèir adhart `0..1` gach nì agus factar co-mheas fìor-ùine; nuair a bhios adhart faisg air `1`, a' glacadh gu luach deireannach mionaideach gu fèin-ghluasadach, a' seachnadh sgrìobhadh DOM nuair nach eil atharrachadh ann; a' tilleadh an robh ùrachadh anns an fhram sa bha.
- Condaithean crìche: chan eil eas-ainmearan aonadan a' nochdadh, tha figearan aon-fhad a' cleachdadh gus caolachadh cunnt a sheachnadh; nuair nach eil tracadh nan aonadan uile nas àirde na `0.002`, a' toir air falbh nod `<svg>` gu fèin-ghluasadach; faodar `unmount()` a ghairm gu h-idempotent.
