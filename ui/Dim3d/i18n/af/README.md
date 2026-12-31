# Oorlaidingslaag vir afmeting-aanduidings op ingenieurstekeninge

Vektor-oorlaidingslaag wat reële-tyd getal-aanduidings op 'n WebGPU-tekenvlak vertoon. Bly skerp op hoë-resolusieskrme, sonder ekstra tekstuur-VRAM- of shader-oorkoers; nodusse word outomaties ongelai nadat die liniaal teruggetrek is.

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

- `Dim3d(host, spec_li, opt?)`: `host` is die houer wat die oorlaidingslaag dra; `spec_li` is 'n reeks aanduiding-tuppels `[x, y, value_units, align, prefix]`, waar `align` `0` (linksgelyk), `1` (gesentreer) of `2` (regs-gelyk) aaneem, en `prefix` opsioneel is (bv. deursnee-simbool `Ø `).
- Opsies `opt`: `span` (viewport-kantlengte, verstek `128`), `font_size` (SVG-gebruikerseenheid-grootte, verstek `3.25`), `ink` (RGB-genormaliseerde reeks), `flip_y` (of die Y-as omgekeer moet word om by WebGPU se bo-positiewe konvensie te pas, verstek `true`), `count` (of die teller met vooruitgang moet rol, verstek `true`), `slide` (gly-in-verskuiwing, verstek `1.6`), `decimals` (aantal desimale syfers, verstek `2`).
- `update(prog_li, unit?, alpha?)`: Werk getalle en posisies by op grond van elke item se `0..1`-vooruitgang en reële-tyd skaalfaktor; span outomaties aan by die presiese eindwaarde wanneer vooruitgang naby `1` is; slaan DOM-skrif oor as daar geen verandering is; gee terug of 'n opdatering in hierdie raam plaasgevind het.
- Grensvoorwaardes: eenheid-naslae word nie vertoon nie; monosporige syfers word gebruik om teltremoring te voorkom; wanneer almal aanduiding-transparansie nie hoër is as `0.002` nie, word die `<svg>`-nodus outomaties verwyder; `unmount()` kan idempotent aangeroop word.
