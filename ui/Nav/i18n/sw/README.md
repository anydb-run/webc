# Bendi ya urambazaji inayoshikamana juu na kuelea kwa uwazi

Upau wa urambazaji wa uwazi usio na ukingo wenye nafasi za kuingiza za pande mbili, unaoshiriki tokeni za mpangilio za `Lg` za `--w-max` na `--pad-x` ili kuoanisha kushoto na kulia na maudhui yaliyo chini, unaoauni kujikunja kiotomatiki unaposogea chini pamoja na kontena la kusogeza na kuelea juu unaposogea juu, na unatoa `[onNav, navEmit]` inayotegemea `rx.hook(true)` kwa ajili ya kuunganisha hali za nje kama `--nav-top` kwenye ukurasa mzima.

## Vilele muhimu vya uunganishaji

`dom` inatumika kuhifadhi navigesheni, `scroll_view` ni chombo ambapo kugeuka halisi hutokea. Maudhui ya upande wa kushoto na wa kulia yawekwe kwenye nodi mbili zinazorudishwa. `onState(hidden, floated)` ya hiari hupokea hali za kuonekana/fichuka na kutarubika. Ukurasa unapofutwa, safisha vipande vya ndani, usajili wa nje na navigesheni kwa mpangilio.

## Mfano wa matumizi

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Vigezo na utoaji

- Hutoa kwa chaguo-msingi `Nav(dom, scroll_view, onState)`: huweka nafasi za kushoto na kulia na kusikiliza kuonekana na kutoweka kwa kusogeza, na hurudisha `[left, right, unmount]`
- Hutoa kwa majina `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: huunganisha nodi za urambazaji zilizopo na kushiriki arifa za hali ya kuonekana na kutoweka
