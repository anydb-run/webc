# Pārvietošanās uz priekšu un atpakaļ vienā konteinerā

Ikreiz, atverot nākamo lapu, vispirms iztīra iepriekšējās lapas mezglus un klausītājus. Atgriežoties, izsauc norādīto funkciju, lai lapu atjaunotu; tāds veidlapas saturs kā paroles un verifikācijas kodi netiek kešoti.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Sīkāka informācija' : 'Saraksts', 'Atgriezties sarakstā')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Skatīt sīkāku informāciju')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` pievieno jaunu lapu un atgriež `[header, un_li]`. Šīs lapas iztīrīšanas funkciju pievieno `un_li`.
- Ja nepieciešams virsraksts, vienreiz izsauc `header()`. Atjaunina tekstu ar `init(title, backLabel)` vai ievieto cilnes joslā `head`. Izsauc `setBack(fn)`, lai mainītu atgriešanās darbību; norādot `undefined`, atgriešanās poga tiek paslēpta.
- `nav.back()` darbojas tāpat kā atgriešanās pogas noklikšķināšana. Pirms konteinera aizvēršanas izsauc `nav.unmount()`.
