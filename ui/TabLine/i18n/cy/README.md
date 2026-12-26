# Bar tagiau danlinell fer

Rhowch `webc add TabLine`. Mae'n addas ar gyfer newid rhwng sawl golwg yn yr un ardal, er enghraifft «Darllen Diweddar» a «Fy Hoffi». Defnyddir testun tywyll a danlinell fer i nodi'r tag cyfredol. Os oes angen panel cynnwys integredig neu arbed dewisiadau, gellir defnyddio [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Hanes Darllen', ['Darllen Diweddar', 'Fy Hoffi'])
```

- Mae `TabLine(dom, value_li, active_val, onChange)` yn gosod y tagiau yn drefn, a gellir defnyddio rhifau neu destunau fel gwerthoedd. Rhaid i'r dudalen ei hun ddangos y cynnwys cychwynnol.
- Mae `init(title, label_li)` yn gosod enw hygyrchedd y bar tagiau a thestun pob tag ar unwaith. Pan fydd yr iaith yn cael ei newid, galwch ef eto i gadw'r dewis a'r ffocws.
- Newid tagiau drwy glicio neu ddefnyddio'r allweddi cyfeiriad chwith/dde; mae `Home` a `End` yn symud i'r dechrau a'r diwedd. Pan fydd y gwerth dewisol yn newid, galwir `onChange(value, keyboard)`; nid oes angen gwerth yn ôl. Mae `keyboard` yn nodi a wnaeth y newid drwy'r allweddi cyfeiriad neu'r allweddi dechrau/diwedd, sy'n ddefnyddiol wrth adfer ffocws ar ôl ail-greu ffurflen.
- Mae `setVal('saved')` yn newid yn weithredol; mae `setVal('saved', false)` yn cydamseru'r statws dewis yn unig. Galwir `unmount()` pan fydd y defnyddiwr yn gadael y dudalen.

Mae [Auth](https://webc.site/zh/ui/Auth) yn cyfuno'r gydran hon â [DropChoice](https://webc.site/zh/ui/DropChoice). Mae defnyddio cyfrinair ffôn symudol a mewngofnodi drwy SMS yn rhannu'r un tag, ac mae'r ddewislen islaw yn nodi'r dull cyfredol.
