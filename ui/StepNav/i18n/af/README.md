# Vorentoe en terug in dieselfde houer

Elke keer wat die volgende bladsy oopgemaak word, skoon eers die vorige bladsy se knope en luisteraars op. Wanneer teruggegaan word, roep die gespesifiseerde funksie aan om die bladsy te heropbou; buffer nie vorm-inhoud soos wagwoorde, verifikasiekodes ens. nie.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Besonderhede' : 'Lys', 'Terug na lys')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Bekyk besonderhede')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monteer 'n nuwe bladsy en retourneer `[header, un_li]`. Voeg die opruimingfunksie van hierdie bladsy by `un_li`.
- Roep `header()` een keer op as 'n titel benodig word. Gebruik `init(title, backLabel)` om die teks te werkstellig, of plaas die etiketbalk in `head`. Roep `setBack(fn)` op om die terugknoppie-handling te verander; koppel `undefined` om die terugknoppie te verborge.
- `nav.back()` het dieselfde effek as die terugknoppie te druk. Om die houer te verlaat, roep `nav.unmount()` op.
