# Flytte fram og tilbake innanfor same container

Kvar gong ei ny side blir opna, blir nodane og lyttarane frå førre side først rydda. Ved tilbakekall blir sida bygd opp på nytt ved hjelp av den oppgjevne funksjonen, og formularinnhald som passord og verifikasjonskodar blir ikkje lagra i cache.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaljar' : 'Liste', 'Tilbake til lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Vis detaljar')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` festar ei ny side og returnerer `[header, un_li]`. Funksjonen som ryddar denne sida, blir lagd til i `un_li`.
- Når det trengst ein tittel, kallar ein `header()` éin gong. Bruk `init(title, backLabel)` til å oppdatere teksten, eller legg fanefeltet i `head`. Kall `setBack(fn)` for å endre tilbakehandlinga; send inn `undefined` for å skjule tilbakeknappen.
- `nav.back()` har same verknad som å klikke på tilbakeknappen. Når du forlèt containeren, kallar du `nav.unmount()`.
