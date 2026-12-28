# Þekku hliðarstikuvalmynd í frostgleri

Sléttur, fljótandi glerloft- og hliðarstýripanel (án ytri skugga) sem færist slétt saman og birtist ásamt efsta stýriborðinu með `var(--nav-top, 68px)`, tryggir rétta staðsetningu og takmarkar hæð sýnilegs svæðis. Innbyggðir titillskililínur, margstigs innsigli (`.L3`) og blár vinstri ábendingarstrika fyrir núverandi ástand styðja CSR-dynamíska vörpun og SSG-færri hydreringu.

## Aðgangsaðferðir

Sendið `[label, href, active, level]`-lista til að halda upprunalegu hegðun tengla. Þegar innri vefsvæðisfletting er þörf skal senda `onPick(href, index, label)`; valið atriði verður uppfært fyrst. Fyrir fyrirhugaða stöðuga valmynd má beint nota `menuHydrate` til að binda hana. Við losun skal kalla samsvarandi hreinsifall.

## Notkunardæmi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Skjöl', [
  ['Fljókva upphaf', '#start', true],
  ['Málkassauppbygging', '#tree', false, 3]
])

// Stóðlögð DOM-endurgerð með skrefbundinni vatnsbindingu
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Stiklar og útflutningur

- `Menu(dom, onPick = null, cls = '')` festir hliðarvalmynd og skilar `{ root, init, setActive, unmount }`. `cls` er bætt við flokkun rótartáknarans.
- `init(title, item_li)` uppfærir titil og tengilista samstillt. Hvert atriði er `[label, href, active?, level?]`; ef `level` er meira en 2 er notaður `.L3` og svipaðir inndráttarflokkar. Ef titillinn er eytt strengur er titillröðin falin.
- `setActive(indexOrHref)` uppfærir núverandi atriði út frá vísitölu sem byrjar á núlli eða tengilslóð og fletir síðan til þess svo það sé sýnilegt.
- Eftir að `onPick(href, index, label)` hefur verið sent verður núverandi atriði uppfært áður en klikkað er á tengil, upprunalega flettingu er stöðvað og fallið kallað. Eftir að fallið hefur skilað niðurstöðu ákveður forritið hvort fletting eigi að fara fram.
- Nafngreint útflutningur `menuHydrate(root, onPick = null)`: tekur beint yfir fyrirframgerða `.Menu`-táknara og skilar `[setActive, unmount]`. Ef táknarinn vantar `.MenuList` skilar hann tómum aðgerðarfalli.
