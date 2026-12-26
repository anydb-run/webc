# Siirtyminen eteenpäin ja takaisin samassa säiliössä

Jokaisella seuraavan sivun avaamisella tyhjennetään ensin edellisen sivun solmut ja kuuntelijat. Palattaessa kutsutaan määritettyä funktiota sivun uudelleen rakentamiseksi, eikä lomakkeen tietoja kuten salasanoja tai vahvistuskoodia tallenneta välimuistiin.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Tiedot' : 'Luettelo', 'Takaisin luetteloon')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Katso tiedot')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` liittää uuden sivun ja palauttaa `[header, un_li]`. Lisää tämän sivun siivousfunktio `un_li`-luetteloon.
- Jos otsikko tarvitaan, kutsu `header()` kerran. Päivitä teksti käyttämällä `init(title, backLabel)` tai lisää välilehtipalkki `head`-osioon. Muuta paluutoimintoa kutsumalla `setBack(fn)`; välitä `undefined` piilottaaksesi paluupainikkeen.
- `nav.back()` toimii samoin kuin paluupainikkeen napsauttaminen. Kun säiliöstä poistutaan, kutsu `nav.unmount()`.
