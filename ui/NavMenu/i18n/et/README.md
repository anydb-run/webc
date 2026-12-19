# NavMenu reaktiivne ülemine navigatsioonimenüü

Töölaua versioonis kuvatakse horisontaalselt üksteisest sõltumatuid klaaskapsli navigatsioonilinke (korduskasutatakse `Btn` komponendi `.BtnP` klassi, mis on sama kõrguse ja tekstuuriga kui paremal asuv `.BtnC`; aktiivne element `.A` märgistatakse sisseteostatud varjuga). Kui vaatevälja laius on `<= 700px`, tõmbub see automaatselt kokku ümmarguseks hamburgernupuks. Esimesel klõpsamisel laaditakse vajaduse korral `ui/Side` külgmenüü ning toetatakse ka progressiivselt hüdreeritud, staatiliselt renderdatud HTML `<a>`-linkide loendit.

## Liitmise põhipunktid

Kutsuge `NavMenu(dom, pop_dom?, onPick?)`, et komponent kinnitada; see tagastab `[init, setActive, unmount]`. Kasutage `init(items, active?)`, et seada korraga lingid ja aktiivne leht – iga kirje peab olema vormis `[label, href]`. Aktiivse lehe väärtuseks võib anda lingi aadressi või nullist alustava indeksi; kui see jäetakse välja, kasutatakse eelmist valikut. Aktiivse lehe eraldi muutmiseks kasutage `setActive(key)`.

Nii töölaua navigatsioon kui ka mobiilne külgmenüü kasutavad valikulist funktsiooni `onPick(href, index, label)`, mis ei pea tagastama väärtust. Kui edastatakse tagasisidefunktsioon, vastutab rakendus ümbersuunamise eest. Staatilise navigatsiooni puhul kutsuge `navMenuHydrate`, et siduda olemasolevad lingid; desinstallimisel kutsuge tagastatud puhastusfunktsiooni.

## Kasutamine

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliendipoolne renderdamine
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Avaleht', '/zh/'],
  ['Dokumentatsioon', '/zh/doc/dev'],
  ['Komponendid', '/zh/ui/']
], '/zh/')

// SSG staatiline HTML ja progressiivne hüdratatsioon (säilitab SEO jaoks otse väljastatud <a>-sildid)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Omadused

- Töölaua versiooni `.NavList > .NavLink.BtnP` ja mobiilse versiooni külgmenüü `.NavDrawer > .NavLink` jagavad sama olekut.
- Töölaua versiooni linkide stiil pärineb täielikult klassist `.BtnP`; lisaraame ei ole. Vasak serv joondub lehekülje sisu `.PageW` servaga, mistõttu negatiivset välisservat pole vaja.
- Toetab SSG eelrenderdamist ja veebikliendipoolset renderdamist

## Parameetrid ja eksport

- Vaikeeksport on `NavMenu(dom, pop_dom = null, onPick = null)`, mis tagastab `[init, setActive, unmount]`. `pop_dom` on mobiilse külgmenüü kinnitamise konteiner; kui see jäetakse välja, kasutatakse menüü juurelementi.
- `init(items, active = eelmine valik)` seab linkide loendi ja aktiivse elemendi. Iga kirje on vormis `[label, href]` ning `active` võib olla lingi aadress või nullist alustav indeks.
- `setActive(indexOrHref)` uuendab aktiivset elementi ja sulgeb mobiilse külgmenüü. `onPick(href, index, label)` käivitub töölaua või külgmenüü klõpsamisel; enne käivitamist on aktiivne element juba uuendatud ja loomulik ümbersuunamine on blokeeritud.
- Nimeliselt eksportitav funktsioon `navMenuHydrate(root, pop_dom = $root(), onPick = null)` võtab üle eelrenderdatud `.NavMenu` menüü. `pop_dom` on vaikimisi lehe juurelement ning funktsioon tagastab desinstallimise funktsiooni. Kui nupp või loend puudub, tagastatakse tühja tegevuse funktsioon.
