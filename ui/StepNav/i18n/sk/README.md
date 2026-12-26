# Posúvanie vpred a späť v rámci rovnakého kontajnera

Pri každom otvorení nasledujúcej stránky sa najprv odstránia uzly a odpočúvače predchádzajúcej stránky. Pri návrate sa zavolá určená funkcia na opätovné vytvorenie stránky; obsah formulárov, ako sú heslá a overovacie kódy, sa neukladá do vyrovnávacej pamäte.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Podrobnosti' : 'Zoznam', 'Späť na zoznam')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Zobraziť podrobnosti')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` namontuje novú stránku a vráti `[header, un_li]`. Funkciu na vyčistenie tejto stránky pridajte do `un_li`.
- Ak je potrebný nadpis, zavolajte `header()` raz. Aktualizujte text pomocou `init(title, backLabel)` alebo vložte panel s kartami do `head`. Pomocou `setBack(fn)` zmeníte akciu pri návrate; odoslaním `undefined` sa tlačidlo návratu skryje.
- `nav.back()` funguje rovnako ako kliknutie na tlačidlo návratu. Pri opustení kontajnera zavolajte `nav.unmount()`.
