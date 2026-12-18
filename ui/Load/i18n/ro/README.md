# Animație de încărcare pur CSS

Un component ușor de animație circulară de încărcare, realizat exclusiv prin stiluri, bazat pe token-urile de design `Lg`; în mod implicit folosește o paletă sobră de nuanțe de gri neutru (suprascriabilă prin `--c-load`), se adaptează automat la setările de animație redusă și nu are niciun export la runtime JS.

## Exemplu de utilizare

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrierea claselor de stil

- `.Load`: indicator circular de încărcare implicit, de `24x24px`
- `.Load.Sm`: indicator compact, de `16x16px`, pentru afișare inline sau în butoane
- `.Load.Big`: indicator de încărcare proeminent, de `36x36px`
- `.LoadBox`: container de rezervă centrat (înălțime minimă implicită `120px`), folosit frecvent ca spațiu rezervat înainte de montarea conținutului asincron
