# Treoirlíne Cionnphléará Conar na hAilt

Comhpháirt chliste chionnphléará taobh na láimhe deise, bunaithe ar chomhcheangal `Menu` agus `scrollSpy`. Tacaíonn sí le scanadh uathoibríoch teidil a bhfuil `id` acu ó chomhthéacs na haidh, le hiondúil rith-chomhcheangailte, agus le hionramháil dhíreach chonair stataigh SSG.

## Príomhphointí comhtháthaithe

Ar dtús, cuir an príomhábhar i bhfeidhm, ansin cuir toradh `spyScan(article)` ar fáil don chatalóg. Nuair a athraítear an t-alt, glaoigh ar `init(title, src)`; cuirfidh an comhpháirt an tsean-éisteacht scrollaithe in ionad. Nuair a úsáidtear coimeádán scrollaithe saincheaptha, cuir an coimeádán céanna ar fáil don chatalóg. Le linn díshuiteála, glaoigh ar `unmount()`.

## Sampla Úsáide

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Rindreáil agus scanadh uathoibríoch CSR
const [init, unmount] = Toc(aside)
init('Catalóg', spyScan(article_el))

// Ionramháil shatach SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paraiméadair agus Aschur

- Tagann `Toc(dom, scroll_view = window, offset = 110)` ar ais le `[init, unmount]`.
- Nuashonraíonn `init(title, src)` an teideal agus an chatalóg go comhuaineach. Is é `src` eagar `[[id, label, level, el?], ...]`, ag teacht le haschur `spyScan`.
- Aschur ainmnithe `tocHydrate(root, scroll_view = window, offset = 110)`: glacann sé le nóid `.Menu.Toc` a rinneadh go statach agus nascann iad le hiondúil ghluaiseachta; tugann sé ar ais feidhm dhíshuiteála
