# NavMenu respondeca supra navigmenuo

Sur labortabloj ĝi montras horizontalajn vitrajn kapsulajn navigligilojn (la nun aktiva elemento portas duoblan-randan elstaregon `.A`); kiam la ekrana larĝo estas `<= 700px`, ĝi aŭtomate faldiĝas en rondan hamburgeran butonon, kiu post klako malfermas la flankan tirkestran navigon `ui/Side`. Ĝi ankaŭ subtenas HTML-liston de `<a>`-ligiloj renditajn per progresiva hidratiga statika rendado.

## Uzo

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klienta rendado
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Ĉefpaĝo', '/zh/', true],
    ['Dokumentaro', '/zh/doc/dev', false],
    ['Komponantoj', '/zh/ui/', false]
  ],
  document.body
)

// SSG statika HTML kun progresiva hidratigo (konservante rekte eldonitajn <a>-etikedojn por SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Trajtoj

- La labortablaj `.NavList > .NavLink` kaj la mobilaj flankeŝrankaj `.NavDrawer > .NavLink` dividatas la saman staton
- La aktiva stato `.A` uzas vitran mimikon kaj la teksturon de `3px double`-dubla rando
- Subtenas rektan eldonon per antaŭrendado de SSG kaj klientan rendadon per la TTT
