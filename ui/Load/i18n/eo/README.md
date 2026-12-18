# Pure-CSS ŝarĝa animacio

Malpeza ringforma ŝarĝa animacia komponanto realigita per nur stiloj surbaze de la dezajnaj jetonoj `Lg`; ĝi defaŭlte uzas moderan neŭtralan grizan koloraron (superigeblan per `--c-load`), aŭtomate adaptiĝas al malstreĉitaj animaciaj agordoj kaj havas neniun JS-rultempan eksportaĵon.

## Ekzemplo de uzo

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Klarigo de stilklasoj

- `.Load`: defaŭlta ringforma ŝarĝa indikilo je `24x24px`
- `.Load.Sm`: kompakta indikilo je `16x16px` por enlinia uzo aŭ butonoj
- `.Load.Big`: okulfrapa ŝarĝa indikilo je `36x36px`
- `.LoadBox`: centrita rezervloka ujo (defaŭlta minimuma alto `120px`), ofte uzata kiel rezervloko antaŭ ol asinkrone aliĝi enhavon
