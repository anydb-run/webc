# @webc.site/rx

Komponente funtzionaleetarako diseinatutako primitibo erreaktiboetako liburutegi arina, klase-instantziak itzultzeko ordez arrayak itzultzen dituena.

Proporciona `val` egoera aldakorreko edukiontzia, `calc` iturri anitzetatik deribatutako balioa eta `bind` ondorio alderanzko lotura; guztira 30 lerro baino ez, kanpoko mendekorik gabe.

## Erabili

Demostrazioa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) fitxategitik dator:

```js
import { bind, calc, val } from '@webc.site/rx'

// Sortu balio erantzuleak [irakurtzeko funtzioa, idazteko funtzioa, harpidetzarako funtzioa] eta deribatutako balio kalkulatuak
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Eguneratu iturburu-egoera; automatikoki piztu deribatu berrikalkulua eta lotutako itzulera-kaiuak
countSet(3)

// Alboko efektuen loturak eta ondoriozko entzuleak garbitzen
unBind()
stopCalc()
```

## Interfazea

### val

`val(init)`-ek egoera-kontainer bat sortzen du eta `[get, set, sub]` hirukotea itzultzen du:

- `get()`：irakurri uneko egoeraren balioa
- `set(next)`：`Object.is` bidez konparatuz duplicatuak kentzen ditu; balioa aldatzean, harpidetu guztiei jakinarazten die eta balio berria itzultzen du
- `sub(fn)`：erregistroa aldatzean deitzeko `fn(cur)` funtzioa erregistratzen du, eta harremana kentzeko `() => boolean` funtzio bat itzultzen du

### calc

`calc(dep_li, fn)` mendeko erantzun-eragikorra irakurketa-soilik sortzen du mendekotasun-iturrien araberako array baten oinarrian, eta `[get, stop, sub]` hirukotea itzultzen du:

- `dep_li`： mendekidura-egoeren zerrenda; elementu bakoitza `[get, ..., sub]` formatuko iturri erreaktiboa da
- `fn(...values)`: mendeku balioak eta emaitza deribatua kalkulatzen duen funtzio garbia
- `stop()`：beharreko goi-mailako guztien harpidetza bat-batean bertan behera uzten du; osagaia deskargatzean deitu daiteke

### bind

`bind(src, fn)` funtzioa berehala deitzen du `fn(src[0]())` behin, uneko balioarekin, eta ondoren aldaketa berrien harpidetza egiten du.

Harpidetza bertan behera uzteko funtzio bat itzultzen du, osagaiaren `unmount()` garbiketa-prozesuarekin zuzenean konbinatzeko.
