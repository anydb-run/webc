# Dimensjonsmerkingsoverlegg for ingeniørtegninger

Vektoroverlegg som viser sanntids numeriske dimensjonsmerker i samvirke med WebGPU-tegnesjiktet. Forblir skarpt på høyt oppløste skjermer uten ekstra teksturgpu-minne eller shaderkostnad. Noder lastes automatisk ut etter at målestokken er trukket tilbake.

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

- `Dim3d(host, spec_li, opt?)`: `host` er beholderen som bærer overlegget; `spec_li` er et tuple-array av dimensjonsmerker `[x, y, value_units, align, prefix]`, der `align` tar `0` (venstrejustert), `1` (sentrert), `2` (høyrejustert), `prefix` er valgfritt (f.eks. diameter-symbol `Ø `).
- Alternativer i `opt`: `span` (kantlengde i visingsrammen, standard `128`), `font_size` (skriftstørrelse i SVG-brukerenheter, standard `3.25`), `ink` (RGB-normalisert array), `flip_y` (om Y-akselen skal snus for å samsvare med WebGUs opp-retning, standard `true`), `count` (om antall skal rulle med fremskritt, standard `true`), `slide` (glideskyveforflytning, standard `1.6`), `decimals` (antall desimalplasser, standard `2`).
- `update(prog_li, unit?, alpha?)`: Oppdaterer tall og posisjoner per element basert på `0..1`-fremskritt og sanntids skalingsfaktor; når fremskrittet nærmer seg `1` ligger det automatisk fast på den nøyaktige slutten, og DOM-skriving hoppes over når ingen endring foreligger; returnerer om en oppdatering skjedde i denne rammesekvensen.
- Grensetilfeller: Enhetssuffiks vises ikke, monospace-sifre brukes for å unngå risting i tellingen; når opasiteten for alle merker er på eller under `0.002`, fjernes `<svg>`-noden automatisk; `unmount()` kan kaldes idempotent.
