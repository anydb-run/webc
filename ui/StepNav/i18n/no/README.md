# Flytte frem og tilbake innenfor samme container

Hver gang en ny side åpnes, ryddes først nodene og lytterne fra forrige side. Ved tilbakegang kalles den angitte funksjonen for å gjenoppbygge siden. Skjemainnhold som passord og verifiseringskoder lagres ikke i hurtigbuffer.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaljer' : 'Liste', 'Tilbake til listen')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Vis detaljer')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monterer en ny side og returnerer `[header, un_li]`. Funksjonen som rydder denne siden legges til i `un_li`.
- Når en tittel er nødvendig, kalles `header()` én gang. Bruk `init(title, backLabel)` til å oppdatere teksten, eller legg fanefeltet i `head`. Bruk `setBack(fn)` til å endre tilbakeaksjonen. Send inn `undefined` for å skjule tilbakeknappen.
- `nav.back()` har samme virkning som å klikke på tilbakeknappen. Når du forlater containeren, kalles `nav.unmount()`.
