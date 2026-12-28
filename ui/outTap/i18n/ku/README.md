# Dengvedana klîka derveyî elementan

Dengvedana bûyerên klîkê yên rûpelê; dema armancê klîkê ne di hundirê girêka bingehîn a diyarkirî de be, fonksiyona paşvevedanê tê xebitandin. Ji bo girtina qatên herikbar û menûyên daketî guncaw e.

## Xalên girêdanê

Girêka kokê ya ku divê were parastin û `fn(event)` veguhezînin. Klîkên li ser girêka kokê û di nav koka wê de tên paşguhkirin. Dema qata pop-up tê girtin, fonksiyona veqetandinê ya vegerandî bikar bînin; dema dîsa tê vekirin, wê ji nû ve girêkin da ku qata pop-up-a veşartî nebesivê li klîkan bersiv bide.

## Mînaka bikaranînê

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametre û vegerandin

- `root`: girêka konteynera sînorî; klîkên li hundirê wê fonksiyona paşvevedanê naxebitînin
- `fn(event)`: fonksiyona paşvevedanê ku dema klîk li herêma derveyî be tê xebitandin
- Fonksiyona paqijkirinê vedigerîne, ji bo rakirina dengvedana klîkê ya giştî
