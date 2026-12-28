# Menú nascleanúna taobh ghloine mhatailte uachtair

Painéal nascleanúna uachtair agus taobhach gloine leachta gan uaimh (gan scáth seachtrach), a dhíreoidh agus a chuirfidh i bhfeidhm go réidh trí `var(--nav-top, 68px)` agus a chuirfidh teorainn le hard an raoin infheicthe de réir gur gearrthaí nó gur taispeántar an barra nascleanúna uachtair; tá líne scoilte teidil, iontráil illeibhéal (`.L3`) agus barra comharthaíochta gorm ar chlé don staid reatha ionsuite ann, agus tacaíonn sé le hionchur dinimiciúil CSR agus le hiontógáil chéimnitheach SSG.

## Príomhphointí nascachta

Ní gá ach liosta `[label, href, active, level]` a chur isteach chun gníomhaíocht bhunaidh na nasc a choinneáil. Nuair a bhíonn nascadh inmheánach de dhíth, cuir `onPick(href, index, label)` isteach; nuashonrófar an eilimint roghnaithe ar dtús. Is féidir `menuHydrate` a úsáid go díreach chun roghchlár statach atá ann cheana a nascadh. Nuair a dhíshuiteáiltear é, glaoigh ar an bhfeidhm ghlanmhachnaimh chomhfhreagrach.

## Sampla úsáide

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Doiciméad', [
  ['Tús tapa', '#start', true],
  ['Struchtúr an chinnse', '#tree', false, 3]
])

// Ionramáil statach le hionúin chéimnitheach DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paraiméadair agus aschur

- `Menu(dom, onPick = null, cls = '')` ceanglaíonn an barra taobh agus thugann sé ar ais `{ root, init, setActive, unmount }`. Cuirtear `cls` leis na clasaí ceannais.
- `init(title, item_li)` nuashonraíonn sé an teideal agus an liosta naisc go comhuaineach. Is é `[label, href, active?, level?]` gach eilimint; má tá `level` níos mó ná 2, úsáidtear clasaí bearnaíochta ar nós `.L3`. Má fhaightear neamhshonraithe é, déileáiltear leis mar eilimint leibhéal a haon. Má tá an teideal ina shreang fholamh, folaítear an barra teidil.
- `setActive(indexOrHref)` nuashonraíonn sé an eilimint reatha de réir innéacs ag tosú ó nialas nó de réir seolta an naisc, agus scrollaíonn sé go dtí áit le feiceáil.
- Tar éis `onPick(href, index, label)` a chur isteach, sula gcloítear an nasc, nuashonrófar an eilimint reatha, cuirfear bac ar an ngluaiseacht bhunaidh, agus glaofar ar an gcomharthaíocht ar ais; nuair a fhilleann sí, cinneann an feidhmchlár an nascadh.
- Eangú ainmnithe `menuHydrate(root, onPick = null)`: glacadh go díreach leis an nód `.Menu` atá réamh-mhaisithe agus tugtar `[setActive, unmount]` ar ais. Má theastaíonn `.MenuList` ón nód, tugtar feidhm neamhghníomhach ar ais.
