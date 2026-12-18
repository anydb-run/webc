# Purong CSS na loading animation

Isang magaan na pure-style na circular loading animation component na gawa base sa mga `Lg` design token. Sa default, gumagamit ito ng konting neutral na grayscale na kulay (maaaring i-override gamit ang `--c-load`), awtomatikong umaangkop sa reduced-motion na setting, at walang anumang JS na runtime export.

## Halimbawa ng paggamit

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Paliwanag ng mga style class

- `.Load`: Default na `24x24px` na circular loading indicator
- `.Load.Sm`: Kompaktong `16x16px` na inline o button-sized na indicator
- `.Load.Big`: Kapansin-pansing `36x36px` na loading indicator
- `.LoadBox`: Isang naka-center na placeholder container (default na minimum height: `120px`), karaniwang ginagamit bilang placeholder bago i-mount ang asynchronous na content
