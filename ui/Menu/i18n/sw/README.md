# Menyu ya Navigasi ya Upani Yenye Kioo cha Kufifisha Iliyoko Kwenye Paa

Paneli ya kioo la kimiminika lisilo na mipaka ya juu na ya pembeni (bila kivuli cha nje), inayopunguzwa/kuonekana kwa pamoja na bari ya juu ya kufungua kwa kutumia `var(--nav-top, 68px)`, hupanga nafasi kwa laini na kuweka kikomo cha urefu wa eneo linaloonekana; ina mstari wa kugawanya kichwa, urekebishaji wa viwango kadhaa (`.L3`) na ukanda wa buluu wa kushoto unaonyesha hali ya sasa, huku ikiiunga mkono uchoraji dinamik wa CSR na hidresheni hatua kwa hatua ya SSG.

## Vipengele Muhimu vya Muunganisho

Weka orodha ya `[label, href, active, level]` ili kudumisha utendaji asili wa viungo. Unapotaka uongoji wa ndani ya tovuti, toa `onPick(href, index, label)`; chaguo iliyochaguliwa itasasishwa kwanza. Menyu statiki iliyopo inaweza kuunganishwa moja kwa moja kwa `menuHydrate`. Wakati wa kuondoa, rudi kifungo cha usafishaji kinacholingana.

## Mfano wa Matumizi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Hati', [
  ['Kuanza Haraka', '#start', true],
  ['Muundo wa Orodha', '#tree', false, 3]
])

// Uchoraji statiki wa DOM kwa uhydration hatua kwa hatua
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Vigezo na Usafirishaji

- `Menu(dom, onPick = null, cls = '')` huweka menyu ya upande na kurudisha `{ root, init, setActive, unmount }`. `cls` huongezwa kwenye jina la class ya node ya mizizi.
- `init(title, item_li)` inasasisha kwa muktibwa kichwa na orodha ya viungo. Kila kipengele ni `[label, href, active?, level?]`, `level` ikizidi 2 tumia ngeli za kunusa kama `.L3`, ikikosekana chakane kama kipengele cha kiwango cha kwanza. Kichwa ikiwa ni strini tupu, ficha sehemu ya kichwa.
- `setActive(indexOrHref)` inasasisha kipengele halikwepo kwa chatiwa kuanzia sifuri au anwani ya kiungo, na kusegesha eneo linaloonekana.
- Baada ya kuingiza `onPick(href, index, label)`, kabla ya kubofya kiungo, kipengele halikwepo kinasisishwa, usaliti wa asili unakataliwa na kukumbusha kinatolewa; baada ya kukumbusha kurejea, programu huamua uongozo.
- Kutoa kwa jina `menuHydrate(root, onPick = null)`: kupokea moja kwa moja node ya `.Menu` iliyoundwa mapema na kurejesha `[setActive, unmount]`. Node ikiwa hakuna `.MenuList`, kurejesha kitendaji cha shughuli tupu.
