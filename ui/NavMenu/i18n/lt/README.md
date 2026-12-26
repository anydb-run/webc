# NavMenu – responsyvus viršutinis navigacijos meniu

Darbalaukio versijoje horizontaliai rodomos nepriklausomos stiklinės kapsulinės navigacijos nuorodos (naudojamas `Btn` komponento `.BtnP` stilius, tos pačios aukščio ir tekstūros kaip dešinėje esantis `.BtnC`, o aktyvus elementas `.A` pažymimas įdubusiu šešėliu). Kai lango plotis `<= 700px`, nuorodos automatiškai suskleidžiamos į apvalą „hamburger" mygtuką; pirmojo spustelėjimo metu pagal poreikį įkeliamas šoninis stalčius `ui/Side`, taip pat palaikomas progresyviai hidratuojamų statinio atvaizdavimo HTML `<a>` nuorodų sąrašas.

## Integruojimo aspektai

Prijungti komponentą iškvietus `NavMenu(dom, pop_dom?, onPick?)` grąžinama `[init, setActive, unmount]`. Naudant `init(items, active?)` vienu metu nustatomos nuorodos ir aktyvus puslapis; kiekvienam elementui pakanka `[label, href]`. Aktyvų puslapį galima nurodyti nuorodos adresu arba indeksu, pradedant nuo 0; praleidus parametras lieka ankstesnis pasirinkimas. Aktyvų puslapį pakeisti atskirai galima naudojant `setActive(key)`.

Darbalaukio navigacija ir mobilusis stalčius naudoja tą patį neprivalomą `onPick(href, index, label)`; grįžtinės reikšmės nereikia. Nustačius atgalinį kvietimą, perėjimą valdo programa. Statinei navigacijai susieti su jau esančiomis nuorodomis iškvietkite `navMenuHydrate`, o atjungiant – grąžinamą valymo funkciją.

## Naudojimas

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Atvaizdavimas kliento pusėje
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Pradinis puslapis', '/zh/'],
  ['Dokumentacija', '/zh/doc/dev'],
  ['Komponentai', '/zh/ui/']
], '/zh/')

// SSG statinis HTML progresyvi hidratacija (išsaugomos tiesiogiai išduodamos SEO skirtos <a> žymos)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Savybės

- Darbalaukio versijos `.NavList > .NavLink.BtnP` ir mobiliosios versijos stalčiaus `.NavDrawer > .NavLink` dalijasi ta pačia būsena.
- Darbalaukio versijos nuorodų stilius visiškai grindžiamas `.BtnP` – papildomo rėmelio nėra, kairysis kraštas sutampa su puslapio turinio `.PageW` linija, todėl neigiamo išorinio atstumo kompensacijos nereikia.
- Palaikomas SSG išankstinis atvaizdavimas tiesioginiam išvedimui ir Web kliento pusės atvaizdavimas

## Parametrai ir eksportai

- Numatytoji eksporto funkcija `NavMenu(dom, pop_dom = null, onPick = null)` grąžina `[init, setActive, unmount]`. `pop_dom` – mobiliojo stalčiaus prijungimo konteineris; praleidus, naudojamas meniu šaknies mazgas.
- `init(items, active = ankstesnis pasirinkimas)` nustato nuorodų sąrašą ir aktyvų elementą. Kiekvienas elementas – `[label, href]`, o `active` gali būti nuorodos adresas arba indeksas, pradedant nuo 0.
- `setActive(indexOrHref)` atnaujina aktyvų elementą ir paslepia mobilųjį stalčių. `onPick(href, index, label)` suveikia spustelėjus darbalaukio meniu arba stalčiuje; prieš suveikiant aktyvus elementas jau būna atnaujintas, o natūralus perėjimas – sustabdytas.
- Vardinis eksportas `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: perima iš anksto atvaizduotą `.NavMenu`; `pop_dom` pagal numatymą – puslapio šaknies mazgas, grąžinamas atjungimo funkcija. Jei trūksta mygtukų arba sąrašo, grąžinama tuščia funkcija.
