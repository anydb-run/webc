# Náigheal nascleanúna amthrátha cártaí dátaí grúpáilte de réir bliana

Náigheal amthrátha blianta a ghreamaíonn ag barr an leatháin, atá dírithe ar liostaí alt blag agus logaí leagain. Ar ríomhairí deisce, taispeántar é mar chártaí gloine leachtacha gan scáth seachtrach agus le fráma roghnaithe `3px double`; ar ghléasanna soghluaiste (`<= 860px`), dlúthaítear go huathoibríoch é ina shruthán sleamhnáin cothrománach a ghreamaíonn, agus cuirtear drathair iomlán stórála `Side` leis. Tacaíonn sé le renderú CSR agus le hiontachas statach SSG.

## Sampla úsáide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blag',
  [['2026', [['Foilsiú innill', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Iontachas statach céimnitheach DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Paraiméadair agus aschur

- Aschur réamhshocraithe `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returna `{ setGroups, setActive, setTitle, unmount }`
- Aschur ainmnithe `timelineHydrate(root, pop_dom, onPick)`: meánaitheann sé an cárta arna aibhsiú ar ghléasanna soghluaiste agus ceanglaíonn sé an drathair stórála leis an gcnaipe gníomhaithe; returna feidhm dícheangail
