# Barra nascleanúna snámhach trédhearcach atá greamaithe den bharr

Barr nascleanúna le sliotáin ar an dá thaobh, trédhearcach agus gan bhrat, a roinneann comharthaí leagain `Lg` `--w-max` agus `--pad-x` chun ailíniú ar chlé agus ar dheis leis an ábhar thíos; tacaíonn sé le filltadh uathoibríoch agus é ag scrollú síos sa choimeádán scrollaithe agus le snámh aníos agus é ag scrollú suas, agus easpórtálann sé `[onNav, navEmit]` bunaithe ar `rx.hook(true)` chun stádais sheachtracha ar nós `--nav-top` a chomhordú ar fud an leathanaigh.

## Príomhphointí Ceangail

`dom` chun an nascleanúint a choinneáil; is é `scroll_view` an coimeádán ina dtarlaíonn an scrollú i ndáiríre. Ceangail an t-ábhar ar chlé agus ar dheis faoi seach leis an dá nód a fhaightear ar ais. Is roghnach é `onState(hidden, floated)`, a ghlacann stáid fholaigh/le feiceáil agus stáid sneabhta. Nuair a dhíthéantar an leathanach, glan na fo-chomhpháirteanna, na cláruithe seachtracha agus an nascleanúint faoi seach.

## Sampla úsáide

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paraiméadair agus easpórtálacha

- Easpórtáil réamhshocraithe `Nav(dom, scroll_view, onState)`: feistíonn sé na sliotáin chlé agus dheis agus éisteacht le hinfheictheacht scrollaithe, agus filleann sé `[left, right, unmount]`
- Easpórtálacha ainmnithe `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ceanglaíonn siad nóid nascleanúna atá ann cheana agus roinneann siad fógraí faoi stádas infheictheachta
