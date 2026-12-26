# Navigationstidslinje med årgrupperede datokort

Års-grupperet datokortliste til blogindlægsfortegnelser og versionslogfiler. På desktop vises som fastgjort sidebjælke; på smalle skærme (`<= 860px`) nedgraderes til almindelig liste med sidens bredde. Understøtter CSR-gengivelse og statisk SSG-hydrering.

## Vigtige integrationspunkter

Tidslinjen bruger en grupperet liste som datakilde. Når `onPick(href, name)` sendes ind, håndterer applikationen navigationen. `init(title, group_li)` opdaterer synkront titlen, årsgrupperne og det samlede antal. `setActive(indexOrHref)` opdaterer kun det aktuelle element. Statiske sider skal blot kalde `timelineHydrate(root)` for at overtage tagfiltreringen.

## Brugseksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Motorudgivelse', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progressiv statisk DOM-hydrering (montering af tag-rullemenu til filtrering)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre og eksport

- `Timeline(dom, onPick = null, extraRender = null)` returnerer `[init, setActive, unmount]`.
- `init(title, group_li)` opdaterer titlen, grupperne og antallet. Hver gruppe er `[år, artikel-liste]`, og hver artikel er `[titel, dato, link, valgt eller ej, ISO-dato]`. Linket er som standard en tom streng, valgt er som standard falsk, og hvis ISO-datoen udelades, bruges den viste datotekst.
- `setActive(indexOrHref)` opdaterer det aktuelle element ud fra et nul-baseret indeks eller en linkadresse. Når `onPick(href, name)` sendes ind, forhindrer klik på et kort den oprindelige navigation og kalder callback'en; efter callback'en returnerer, afgør applikationen navigationen.
- `extraRender(act)` modtager handlingsområdets node ved første montering, kan tilføje knapper eller komponenter og returnere en oprydningsfunktion.
- Navngivet eksport `timelineHydrate(root)`: hydrerer den SSR-direkte `.TagFilter`-rullemenu til `ui/TagFilter`, skjuler ikke-matchnende kort og tomme år efter kortets `data-tag`, og returnerer en afmonteringsfunktion.
