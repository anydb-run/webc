# Treoirlíne Cionnphléará Conar na hAilt

Comhpháirt chliste chionnphléará taobh na láimhe deise, bunaithe ar chomhcheangal `Menu` agus `scrollSpy`. Tacaíonn sí le scanadh uathoibríoch teidil a bhfuil `id` acu ó chomhthéacs na haidh, le hiondúil rith-chomhcheangailte, agus le hionramháil dhíreach chonair stataigh SSG.

## Sampla Úsáide

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Rindreáil agus scanadh uathoibríoch CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Conar', article_el)

// Ionramháil shatach SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paraiméadair agus Aschur

- Aschur réamhshocraithe `Toc(dom, title, src, scroll_view = window, offset = 110)`: glacann `src` le heilimint chomhthéacs nó le `[[label, id, level], ...]`, agus tugann sé ar ais `[setSource, setTitle, unmount]`
- Aschur ainmnithe `tocHydrate(root, scroll_view = window, offset = 110)`: glacann sé le nóid `.Menu.Toc` a rinneadh go statach agus nascann iad le hiondúil ghluaiseachta; tugann sé ar ais feidhm dhíshuiteála
