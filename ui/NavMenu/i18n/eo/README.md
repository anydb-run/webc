# NavMenu respondeca supra navigmenuo

Sur labortablo horizontale montri reciproke sendependajn vitrajn kapsulajn navigajn ligilojn (reuzante la `.BtnP` de `Btn`, samaltajn kaj samteksturajn kiel la dekstran `.BtnC`; la aktuala elemento `.A` markita per enpremita ombro); kiam la vidplata larĝo estas `<= 700px`, aŭtomate faldiĝi en rondan hamburgeran butonon, kies alklako aperigas la flankan tirkestan navigon `ui/Side`; samtempe subteni progresive hidratitan statike renditan HTML `<a>`-ligilliston.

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

- La labortabla `.NavList > .NavLink.BtnP` kaj la portebla tirkesta `.NavDrawer > .NavLink` dividas saman staton
- La labortabla ligila stilo tute devenas el `.BtnP`, sen kroma ekstera rando; la maldekstra rando estas sur la sama linio kiel la paĝa enhavo `.PageW`, do ne bezonas negativan ekstermarĝenon por kompensi
- Subtenas rektan eldonon per antaŭrendado de SSG kaj klientan rendadon per la TTT
