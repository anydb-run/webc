# Menyu ya Navigasi ya Upani Yenye Kioo cha Kufifisha Iliyoko Kwenye Paa

Paneli ya kioo la kimiminika lisilo na mipaka ya juu na ya pembeni (bila kivuli cha nje), inayopunguzwa/kuonekana kwa pamoja na bari ya juu ya kufungua kwa kutumia `var(--nav-top, 68px)`, hupanga nafasi kwa laini na kuweka kikomo cha urefu wa eneo linaloonekana; ina mstari wa kugawanya kichwa, urekebishaji wa viwango kadhaa (`.L3`) na ukanda wa buluu wa kushoto unaonyesha hali ya sasa, huku ikiiunga mkono uchoraji dinamik wa CSR na hidresheni hatua kwa hatua ya SSG.

## Mfano wa Matumizi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumenti',
  [
    ['Kuanza Haraka', '#start', true],
    ['Muundo wa Orodha', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Uchoraji statiki wa DOM kwa uhydration hatua kwa hatua
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Vigezo na Usafirishaji

- Usafirishaji wa chaguo-msingi `Menu(dom, title, item_li, onPick)`: kipengele ni `[label, href, active, level]`, na hurudisha `{ setItems, setActive, setTitle, unmount }`
- Usafirishaji wenye jina `menuHydrate(root, onPick)`: huchukua moja kwa moja nodi ya `.Menu` iliyochorwa mapema, na hurudisha `[setActive, unmount]`
