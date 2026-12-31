# Laekinni külgplangust navigatsioonimenüü

Sujuv vedelklaasist lae- ja külgpaneeli navigatsioon (ilma välise varjuta), mis kohaneb `var(--nav-top, 68px)` abil ülemise navigeerimisriba kokku- ja avamisega, tagades sujuva positsioneerimise ning piirates nähtava ala kõrgust. Sisaldab automaatselt loodud pealkirjaeraldusjoont, mitmetasemelist sisetõmmet (`.L3`) ja aktiivse elemendi vasakul küljel olevat sinist indikaatorriba. Toetab dünaamilist CSR-renderdamist ja SSG-progresiivset hüdratatsiooni.

## Integreerimise põhipunktid

Edasta loend `[label, href, active, level]`, et säilitada lingi natiivne käitumine. Saidi sisese navigatsiooni korral edasta `onPick(href, index, label)`, valitud element uuendatakse esmalt. Olemasoleva staatilise menüü saab otse siduda funktsiooniga `menuHydrate`. Demonteerimisel kutsu vastav puhastamisfunktsioon.

## Kasutusnäide

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentatsioon', [
  ['Kiire alustamine', '#start', true],
  ['Kataloogistruktuur', '#tree', false, 3]
])

// Progresiivse hüdratatsiooni staatiline DOM-renderdamine
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameetrid ja eksport

- `Menu(dom, onPick = null, cls = '')` kinnitab külgriba ja tagastab `{ root, init, setActive, unmount }`. `cls` lisatakse juurelemendi klassinimele.
- `init(title, item_li)` sünkrooniselt uuendab pealkirja ja linkide loendit. Iga element on vormis `[label, href, active?, level?]`; kui `level` on suurem kui 2, kasutatakse sisselükkemärke nagu `.L3`, muidu käsitletakse elementi esimese taseme elemendina. Kui pealkiri on tühi string, peidetakse pealkirjariba.
- `setActive(indexOrHref)` uuendab aktiivset elementi nullist alates indeksi või lingi aadressi põhjal ja kerib selle nähtavale kohale.
- Kui on edastatud `onPick(href, index, label)`, uuendatakse linkile klikkimisel enne üleminekut aktiivne element, takistatakse algset ümbersuunamist ja kutsutakse tagasifunktsioon; pärast tagasisäudet otsustab rakendus navigeerimise.
- Nimetatud eksport `menuHydrate(root, onPick = null)` võtab otse üle eelrenderdatud `.Menu` sõlme ja tagastab `[setActive, unmount]`. Kui sõlmelt puudub `.MenuList`, tagastatakse tühifunktsioonid.
