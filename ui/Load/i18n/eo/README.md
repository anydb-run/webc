# Pure-CSS ŝarĝa animacio

Nura enkonduko de `Load` sufiĉas por montri rondan ŝarĝan animacion. Se la paĝo jam enkondukis `Lg`, la komponento uzos ties kolorskemon kaj vitran fonon; oni ankaŭ povas agordi la koloron de la ringo per `--c-load`. La komponento aŭtomate adaptiĝas al sistemaj agordoj pri reduktitaj dinamaj efikoj, kun eksporto sen JS-rultempo.

## Enkondukaj punktoj

Metu la `Load`-nodon en la areon, kiu atendas. Kiam la peto komenciĝas, agordu `aria-busy` de la ujo; post ĝia fino, forigu la indikilon kaj restarigu tiun staton. En butonoj uzu `Load Sm` kaj samtempe agordu la originan `disabled`; la vokanto kontrolu, kiam ĝi estas restarigita.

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
- `.LoadBox` montras la ŝarĝan animacion centre en la enhava areo, kun defaŭlta minimuma alto de `120px`.
- `.LoadBox.LoadFloat` montras la ŝarĝan animacion centre en la vidkampo, kio taŭgas por la etapo, kiam la kodo de pop-up-fenestro ankoraŭ ne tute elŝutiĝis kaj en la paĝo ankoraŭ ne ekzistas ujo por tia fenestro. Ĝi ne blokas klakojn.
