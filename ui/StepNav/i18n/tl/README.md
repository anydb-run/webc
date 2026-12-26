# Pagpunta at Pagbabalik sa Loob ng Iisang Container

Sa bawat pagbubukas ng susunod na pahina, linisin muna ang mga node at listener ng nakaraang pahina. Kapag bumabalik, tawagin ang tinukoy na function para muling buuin ang pahina; huwag i-cache ang mga nilalaman ng form tulad ng password at verification code.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalye' : 'Listahan', 'Bumalik sa Listahan')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Tingnan ang Detalye')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- Ang `nav.open(body, onBack?)` ay nag-mount ng bagong pahina at nagbabalik ng `[header, un_li]`. Idagdag ang cleanup function ng kasalukuyang pahina sa `un_li`.
- Kapag kailangan ng pamagat, tawagin ang `header()` nang isang beses. Gamitin ang `init(title, backLabel)` para i-update ang teksto, o ilagay ang tab bar sa `head`. Tawagin ang `setBack(fn)` para baguhin ang back action; ipasa ang `undefined` para itago ang back button.
- Ang `nav.back()` ay may parehong epekto sa pag-click sa back button. Kapag aalis na sa container, tawagin ang `nav.unmount()`.
