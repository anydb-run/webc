# Tabaka la Mwangako wa Vipimo vya Mchoro wa Uhandisi

Tabaka la vektori linaloshikilia upatanisho wa michoro wa WebGPU ili kuonyesha vichapisho vya namba za wakati halisi. Linabaki wazi kwenye skrini za chetu cha juu, bila gharama ya ziada ya kumbukumbu ya texture na shadheri; nodi hupunguzwa kiotomatiki baada ya kurejesha kipimo.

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

- `Dim3d(host, spec_li, opt?)`: `host` ni chombo kinachobeba tabaka la mwangako; `spec_li` ni orodha ya mitambo vya vichapisho `[x, y, value_units, align, prefix]`, ambapo `align` inachukua `0` (mpangilio wa kushoto), `1` (katikati), `2` (mpangilio wa kulia), na `prefix` ni hiari (kwa mfano alama ya upana `Ø `).
- Chaguzi za `opt`: `span` (urefu wa upande wa mtazamaji, chaguo msingi `128`), `font_size` (ukubwa wa herufi katika vitengo vya mtumiaji wa SVG, chaguo msingi `3.25`), `ink` (orodha ya RGB iliyorekebwa), `flip_y` (kugeuza mhimili wa Y ili kulingana na WebGPU inayotumia juu kama chanya, chaguo msingi `true`), `count` (kukumbua kwa kupinda kulingana na maendeleo, chaguo msingi `true`), `slide` (usawa wa kuingia, chaguo msingi `1.6`), `decimals` (idadi ya tarakimu za desimali, chaguo msingi `2`).
- `update(prog_li, unit?, alpha?)`: Inasasisha namba na mahali kulingana na maendeleo ya `0..1` ya kila kipengele na kiwango cha wakati halisi; maendeleo yanapokaribia `1` hushikwa kiotomatiki kwenye thamani ya mwisho sahihi, hupitisha kuandika DOM kama hakuna mabadiliko; inarudisha kama sasisho limefanyika kwenye fremu hii.
- Hali za mipaka: mnyambuliko wa vitengo huonyeshwi, namba za mtindo mmoja zinatumiwa ili kuzuia mtetemeo wa kukumbua; wakati uwazi wa vichapisho vyote hauzidi `0.002`, nodi ya `<svg>` hutozwa kiotomatiki; kumpiga `unmount()` mara kadiri ya mara kunafanana na kumpiga mara moja.
