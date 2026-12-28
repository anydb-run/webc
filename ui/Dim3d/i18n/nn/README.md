# Dimensjonsmerke-överlegg for teknisk teikning

Vektor-överlegg som viser sanntidsverdimarkeringar i samspel med WebGPU-teiknflata. Hald klarheit på høgoppløyde skjermer utan ekstra teksturminne eller shaderkostnad. Demonterer noden automatisk når linealen trekkjast attende.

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

- `Dim3d(host, spec_li, opt?)`: `host` er behaldarkassen for överlegget; `spec_li` er ei liste av dimensjonsmerketuppelar `[x, y, value_units, align, prefix]`, der `align` tek verdien `0` (venstrejustert), `1` (sentrert) eller `2` (høgrejustert), medan `prefix` er valfri (til dømes diameter-teiknet `Ø `).
- Alternativ i `opt`: `span` (visningsrammens kantlengd, standard `128`), `font_size` (skriftstorleik i SVG-brukareiningar, standard `3.25`), `ink` (normalisert RGB-arrayer), `flip_y` (om Y-akselen skal snusast for å tilsvarer WebGPU si oppegåande positivretning, standard `true`), `count` (om tellaren skal rullegjere med fremskrivinga, standard `true`), `slide` (glideskifft, standard `1.6`), `decimals` (tal på desimalar, standard `2`).
- `update(prog_li, unit?, alpha?)`: oppdaterer tal og posisjonar med fremskriving `0..1` for kvar post og ein sanntidsproportionsfaktor; når fremskrivinga nærmar seg `1` klistrar den seg automatisk til den presise sluttverdien, og når ingenting endrar seg hoppa over DOM-skriving; returnerer om det skjedde ein oppdatering i denne ramma.
- Grensetilfelle: vis ikkje einingssufiks, bruk sifre med fast breidde for å unngå tallelring; fjern `<svg>`-noden automatisk når gjennomsiktigheten til alle merkeringar er ikkje høgare enn `0.002`; `unmount()` kan kallas idempotent.
