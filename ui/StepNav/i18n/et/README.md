# Samas konteineris edasi ja tagasi liikumine

Iga järgmise lehe avamisel puhastatakse esmalt eelmise lehe sõlmed ja kuulajad. Tagasi pöördudes kutsutakse määratud funktsiooni, et leht uuesti konstrueerida; parooli, kinnituskoodi ega muid vormivälje sisu vahemällu ei hoita.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Üksikasjad' : 'Loend', 'Tagasi loendile')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Vaata üksikasju')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` paigaldab uue lehe ja tagastab `[header, un_li]`. Käesoleva lehe puhastusfunktsioon lisatakse `un_li` hulka.
- Pealkirja vajaduse korral kutsutakse üks kord `header()`. Teksti uuendatakse `init(title, backLabel)` abil või asetatakse vahelehtede riba `head`-i. `setBack(fn)` abil muudetakse tagasilülitust; `undefined` sisestamisel peidetakse tagasinupp.
- `nav.back()` toimib samamoodi nagu tagasinupu klõpsamine. Konteinerist lahkumisel kutsutakse `nav.unmount()`.
