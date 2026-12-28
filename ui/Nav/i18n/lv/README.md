# Pārredzama piepeldoša griestu navigācijas josla

Caurspīdīga, bezapmales divpusēju spraugu navigācijas josla, kas koplieto `Lg` izkārtojuma parametrus `--w-max` un `--pad-x`, lai izlīdzinātu ar apakšējo saturu pa kreisi un pa labi; atbalsta automātisku paslēpšanos, ritnot konteineru uz leju, un parādīšanos, ritnot uz augšu, kā arī eksportē uz `rx.hook(true)` balstītos `[onNav, navEmit]`, lai visa lappuse varētu sasaistīties ar ārējiem stāvokļiem, piemēram, `--nav-top`.

## Galvenie pievienošanas punkti

`dom` tiek izmantots navigācijas izvietošanai, `scroll_view` ir konteiners, kurā faktiski notiek ritināšana. Kreisās un labās puses saturu pievienojiet atbilstoši diviem atgūtajiem mezgliem. Pēc izvēles `onState(hidden, floated)` saņem redzamības un peldošā stāvokļa informāciju. Lappuses atinstalēšanas laikā atsevišķi atbrīvojiet apakškomponentes, ārējās abonēšanas un navigāciju.

## Lietošanas piemērs

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametri un eksporti

- Noklusējuma eksports `Nav(dom, scroll_view, onState)`: pievieno kreiso un labo spraugu un ritināšanas parādīšanās-paslēpšanās klausītāju, atgriež `[left, right, unmount]`
- Nosauktais eksports `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: piesaista esošu navigācijas mezglu un koplieto parādīšanās-paslēpšanās stāvokļa paziņojumus
