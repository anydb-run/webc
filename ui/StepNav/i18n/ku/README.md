# Di heman konteynerê de pêşveçûn û vegerîn

Her carê rûpela nû veşî, pêşî girêk û guhdarên rûpela berê paqij bike. Dema vegerînê fonksiyona diyarkirî ji bo nûve avakirina rûpelê bixwîne; naverên formê wekî şîfre û koda piştrastkirinê neyê depokirin.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Hûrgulî' : 'Lîste', 'Vegerî lîsteyê')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Hûrgulîan bibîne')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` rûpela nû girêdide û `[header, un_li]` vedigerîne. Fonksiyona paqijkirina vê rûpelê zêde bike nav `un_li`.
- Heke sernav pêwîst be, carekê `header()` bixwîne. Bi `init(title, backLabel)` nivîsên nû bike, an jî tabloya etîketan têxe nav `head`. `setBack(fn)` bixwîne da ku çalakiya vegerînê biguhêre; `undefined` bişîne da ku bişkojka vegerînê veşêre.
- `nav.back()` bi zeliqandina bişkojka vegerînê heman bandorê dike. Dema ji konteynerê derkeve, `nav.unmount()` bixwîne.
