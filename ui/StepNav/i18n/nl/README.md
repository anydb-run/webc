# Vooruit en terug binnen dezelfde container

Bij elke keer dat u een volgende pagina opent, worden eerst de knooppunten en listeners van de vorige pagina opgeruimd. Bij terugkeer wordt de opgegeven functie aangeroepen om de pagina opnieuw op te bouwen; formulierinhoud zoals wachtwoorden en verificatiecodes wordt niet gecached.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Details' : 'Lijst', 'Terug naar lijst')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Details bekijken')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` koppelt een nieuwe pagina en geeft `[header, un_li]` terug. Voeg de opruimfunctie van deze pagina toe aan `un_li`.
- Roep `header()` eenmaal aan wanneer een titel nodig is. Werk de tekst bij met `init(title, backLabel)`, of plaats de tabbalk in `head`. Roep `setBack(fn)` aan om de terugkeeractie te wijzigen; geef `undefined` door om de terugkeerknop te verbergen.
- `nav.back()` heeft hetzelfde effect als op de terugkeerknop klikken. Roep `nav.unmount()` aan wanneer u de container verlaat.
