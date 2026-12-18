# Laekinni külgplangust navigatsioonimenüü

Sujuv vedelklaasist lae- ja külgpaneeli navigatsioon (ilma välise varjuta), mis kohaneb `var(--nav-top, 68px)` abil ülemise navigeerimisriba kokku- ja avamisega, tagades sujuva positsioneerimise ning piirates nähtava ala kõrgust. Sisaldab automaatselt loodud pealkirjaeraldusjoont, mitmetasemelist sisetõmmet (`.L3`) ja aktiivse elemendi vasakul küljel olevat sinist indikaatorriba. Toetab dünaamilist CSR-renderdamist ja SSG-progresiivset hüdratatsiooni.

## Kasutusnäide

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentatsioon',
  [
    ['Kiire alustamine', '#start', true],
    ['Kataloogistruktuur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresiivse hüdratatsiooni staatiline DOM-renderdamine
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameetrid ja eksport

- Vaikimisi eksport `Menu(dom, title, item_li, onPick)`: kirjed on vormis `[label, href, active, level]`; tagastab `{ setItems, setActive, setTitle, unmount }`
- Nimega eksport `menuHydrate(root, onPick)`: võtab üle eelrenderdatud `.Menu` sõlme ja tagastab `[setActive, unmount]`
