# Kohandatava välimusega sildinaavigatsioon

[Tab](https://webc.site/zh/ui/Tab) ja [TabLine](https://webc.site/zh/ui/TabLine) jagavad ühist valiku olekut ja klaviatuuritoiminguid. Kui vajad vaid sildinaavigatsiooni, saad neid otse kasutada.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'päev'], ['week', 'nädal']],
  'day',
  (value, keyboard) => show(value)
)
```

- Iga element koosneb järjest väärtusest, sildist ja valikulisest `render(button, label)` funktsioonist. Renderduskutsel võib tagastada puhastusfunktsiooni.
- Vasakud ja paremad suunavõtmed lülitavad elemente tsükliliselt; `Home` ja `End` valivad vastavalt esimese ja viimase elemendi. Sildinupud kasutavad klassi `.TabBtn` ning valimisel lisandub klass `.A`.
- `setVal(value, false)` ei käivita vahetamisel neljandat parameetrit `onChange(value, keyboard)`. Viies parameeter `onSelect(value, index, previous)` sünkroonib välise vaatega ning töötab ka algseadistamisel ja vaikimisi vahetamisel. Esimese kutse eelnev indeks on -1.
- Uuenda sildisid kohapeal `setLabels(labels)` abil ja vabasta ressursid `unmount()` kutsega.

## Parameetrid ja väljastused

- `TabBase(dom, item_li, active_val, onChange, onSelect)` tagastab `{ nav, setVal, setLabels, unmount }`. `item_li` iga element on `[value, label = '', render?]`, kus `render(button, label)` võib tagastada puhastusfunktsiooni. Kui `active_val` puudub, valitakse esimene element.
- `onChange(value, keyboard)` käivitub kasutaja vahetamisel, kusjuures `keyboard` näitab, et vahetus toimus klaviatuuri abil. `onSelect(value, index, previous)` käivitub algseadistamisel, kasutaja vahetamisel ja vaikimisi vahetamisel; algseadistuse eelnev indeks on -1.
- `setVal(value, notify = true, keyboard = false)` uuendab valitud väärtust; kui `notify` on false, ei kutsuta `onChange` funktsiooni. `setLabels(label_li)` uuendab silditekste indeksite järgi, jättes esitamata elemendid muutumatuna.
