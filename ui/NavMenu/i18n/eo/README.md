# NavMenu respondeca supra navigmenuo

Sur la labortabla platformo horizontale montriĝas inter si sendependaj vitraj kapsulaj navigaj ligiloj (reuzante la `.BtnP` de `Btn`, kun sama alteco kaj teksturo kiel la dekstra `.BtnC`; la aktuala elemento `.A` estas indikata per enkonkava ombro). Kiam la larĝo de la rigardfenestro estas `<= 700px`, ili aŭtomate plegiĝas en rondan hamburgeran butonon; ĉe la unua alklako la flanka tirkesta navigado `ui/Side` estas ŝargenda laŭbezone. Samtempe subtenatas listo de HTML-ligiloj `<a>` kun progresiva hidratigo kaj statika rendado.

## Integraj punktoj

Voku `NavMenu(dom, pop_dom?, onPick?)` por montri ĝin; ĝi revenigas `[init, setActive, unmount]`. Per `init(items, active?)` oni samtempe agordas la ligilojn kaj la aktivan paĝon; ĉiu elemento bezonas nur `[label, href]`. La aktiva paĝo povas esti ligila adreso aŭ indekso komencanta de 0; se preterlasita, la antaŭa elekto estas konservata. Por ŝanĝi nur la aktivan paĝon, uzu `setActive(key)`.

La labortabla navigado kaj la movebla tirkesto komune uzas la opcion `onPick(href, index, label)`; neniu reveniga valoro estas bezonata. Se funkcio estas transdonita, la aplikaĵo traktas la transiron. Por statika navigado, voku `navMenuHydrate` por ligi la ekzistantajn ligilojn; ĉe malmuntado, voku la revenigitan purigan funkcion.

## Uzo

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klienta rendado
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Ĉefpaĝo', '/zh/'],
  ['Dokumentaro', '/zh/doc/dev'],
  ['Komponantoj', '/zh/ui/']
], '/zh/')

// SSG statika HTML kun progresiva hidratigo (konservante rekte eldonitajn <a>-etikedojn por SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Trajtoj

- La labortabla `.NavList > .NavLink.BtnP` kaj la portebla tirkesta `.NavDrawer > .NavLink` dividas saman staton
- La labortabla ligila stilo tute devenas el `.BtnP`, sen kroma ekstera rando; la maldekstra rando estas sur la sama linio kiel la paĝa enhavo `.PageW`, do ne bezonas negativan ekstermarĝenon por kompensi
- Subtenas rektan eldonon per antaŭrendado de SSG kaj klientan rendadon per la TTT

## Parametroj kaj eksportoj

- La defaŭlta eksporto estas `NavMenu(dom, pop_dom = null, onPick = null)`, kiu revenigas `[init, setActive, unmount]`. `pop_dom` estas la montra kontejnero por la movebla tirkesto; se preterlasita, la raduna nodo de la menuo estas uzata.
- `init(items, active = lasta elekto)` agordas la ligilan liston kaj la aktivan elementon. Ĉiu elemento estas `[label, href]`, kaj `active` povas esti ligila adreso aŭ indekso komencanta de 0.
- `setActive(indexOrHref)` ĝisdatigas la aktivan elementon kaj fermas la moveblan tirkeston. `onPick(href, index, label)` estas ekigita ĉe alklako sur la labortablo aŭ en la tirkesto; antaŭ la ekigo la aktiva elemento jam estas ĝisdatigita kaj la natura transiro estas malhelpita.
- Nomita eksporto `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: ĝi transprenas antaŭrenderitan `.NavMenu`; `pop_dom` defaŭlte estas la paĝa raduna nodo, kaj ĝi revenigas muntmalfunkcion. Se butono aŭ listo mankas, ĝi revenigas senagontan funkcion.
