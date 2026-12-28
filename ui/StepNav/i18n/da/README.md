# Gå fremad og tilbage i den samme container

Hver gang den næste side åbnes, ryddes først knudepunkterne og lytterne fra den forrige side. Ved tilbagevenden kaldes den angivne funktion til at genoprette siden; der caches ikke formularindhold som adgangskoder eller bekræftelseskoder.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaljer' : 'Liste', 'Tilbage til liste')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Se detaljer')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monterer en ny side og returnerer `[header, un_li]`. Føj sidens oprydningsfunktion til `un_li`.
- Kald `header()` én gang, når en titel er nødvendig. Brug `init(title, backLabel)` til at opdatere teksten, eller placer fanefeltet i `head`. Kald `setBack(fn)` for at ændre tilbagevenden; overfør `undefined` for at skjule tilbageknappen.
- `nav.back()` har samme virkning som at klikke på tilbageknappen. Kald `nav.unmount()` ved forladelse af containeren.
