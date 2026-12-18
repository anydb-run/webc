# Metų grupių datų kortelių laiko juostos navigacija

Metų grupavimo datų kortelių sąrašas, skirtas tinklaraščio straipsnių sąrašui ir versijų žurnalo istorijai; darbalaukyje – prisitvirtinantis šoninis skydelis, o siauruose ekranuose (`<= 860px`) – paprastas viso puslapio pločio sąrašas. Palaikomas CSR atvaizdavimas ir SSG statinis hidratavimas.

## Naudojimo pavyzdys

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Tinklaraštis',
  [['2026', [['Variklio leidimas', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Palaipsniui hidratuojamas statinis DOM (prijungiamas žymų išskleidžiamasis filtravimas)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrai ir eksportas

- Numatytasis eksportas `Timeline(dom, title, group_li, onPick, extraRender)`: grąžina `{ setGroups, setActive, setTitle, unmount }`
- Vardinis eksportas `timelineHydrate(root)`: SSR tiesiogiai išvestą `.TagFilter` išskleidžiamąjį meniu hidratuoja į `ui/TagFilter`, pagal kortelės `data-tag` slėpia neatitinkančias korteles ir tuščius metus, grąžina pašalinimo funkciją
