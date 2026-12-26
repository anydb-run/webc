# Avancado kaj revenado ene de la sama ujo

Ĉiufoje kiam oni malfermas la sekvan paĝon, oni unue forigas la nodojn kaj aŭskultantojn de la antaŭa paĝo. Kiam oni revenas, oni alvokas la indikitajn funkciojn por rekonstrui la paĝon, sen konservi en kachero formulajn enhavojn kiel pasvortojn kaj kontrolkodojn.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaloj' : 'Listo', 'Reveni al la listo')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Vidi detalojn')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` montas novan paĝon, redonas `[header, un_li]`. Aldonu la forigan funkcion de tiu paĝo al `un_li`.
- Kiam bezonas la titolo, alvoku `header()` unufoje. Ĝisdatigu la tekston per `init(title, backLabel)`, aŭ metu la etikedan bendon en `head`. Alvoku `setBack(fn)` por ŝanĝi la revenan agon; transdonu `undefined` por kaŝi la revenan butonon.
- `nav.back()` funkcias same kiel klako sur la revena butono. Kiam oni forlasas la ujon, alvoku `nav.unmount()`.
