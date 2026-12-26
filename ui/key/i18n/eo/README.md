# Determino de la stato de klavara enigo kaj lanĉo por alirebleco

Provizas determinon de redakteblaj enigaj elementoj kaj ligadon de klavara aktivigo per Enter / Space, por uzo de propraj butonoj kaj ĝeneralaj klavombinaĵoj.

## Ĉefaj punktoj pri integriĝo

Kiam oni integras klavaran aktivigon por propraj regiloj, uzu `onKeyTap(el, fn)` por ligi la klavojn Enter kaj spaco; dum elmuntado plenumu la redonitan funkcion por malkonekti ilin. Origaj butonoj jam havas klavaran aktivigon. Por paĝaj rapidklavoj, oni povas unue uzi `isEditable(event.target)` por ekskludi tekstajn enigaĵojn.

## Ekzemplo de uzo

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportitaj interfacoj

- `isEditable(el)`: determinas, ĉu nodo estas `INPUT`, `TEXTAREA`, `SELECT` aŭ redaktebla regiono
- `onKeyTap(el, fn)`: ligas lanĉon per la klavoj `Enter` kaj `Space` al neteraj butonaj nodoj kaj returnas malligilan funkcion

## Listoj, kradoj kaj paĝsignoj

- `verticalStep(event)` redonas `-1` kiam oni premas la supran klavon, kaj `1` kiam oni premas la malsupran.
- `horizontalStep(event, root?)` traktas la maldekstrajn kaj dekstrajn klavojn laŭ la legadodirekto. Defaŭlte ĝi uzas la dokumentan direkton; kiam oni transdonas ujon, ĝi decidas laŭ la efektiva aranĝdirekto de la ujo.
- La du funkcioj nur malhelpas la defaŭltan agadon de la koncernaj direktaĵaj klavoj. Por aliaj klavpremoj, klavpremoj dum enigo per eniga metodo, kaj jam traktitaj eventoj, ili redonas `0`.
- `cycleIndex(index, delta, size)` cirkulas inter la du finoj de listo per paŝo de `1` aŭ `-1`. Se nenio estas elektita, ĝi komencas ĉe la unua aŭ lasta elemento; por malplena listo ĝi redonas `-1`.
