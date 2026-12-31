# Kontainer berean aurrera eta atzera joatea

Orri hurrengoa ireki bakoitzean, aurreko orriko nodoak eta entzuleak garbitu lehenik. Atzera egitean, deitu adierazitako funtzioari orria berreraikitzeko; ez gorde cachean pasahitzak, egiaztapen-kodeak edo formularioko beste eduki batzuk.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Xehetasunak' : 'Zerrenda', 'Itzuli zerrendara')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Ikusi xehetasunak')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` funtzioak orri berria muntatzen du, eta `[header, un_li]` itzultzen du. Gehitu orri honetako garbitze-funtzioa `un_li`-ra.
- Titulu bat behar denean, deitu behin `header()` funtzioari. Erabili `init(title, backLabel)` testuak eguneratzeko, edo sartu fitxa-barra `head` barruan. Deitu `setBack(fn)`-ri atzerako ekintza aldatzeko; pasa `undefined` atzera botoia ezkutatzeko.
- `nav.back()`-ek atzera botoia sakatzearen berdina egiten du. Kontainerretik irtetean, deitu `nav.unmount()`-ri.
