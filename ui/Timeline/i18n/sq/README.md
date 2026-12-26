# Navigim kronologjik me karta datash të grupuara sipas vitit

Listë kartash datash të grupuara sipas vitit, e orientuar për listën e artikujve të blogut dhe regjistrin e versioneve; në desktop, shiriti anësor i ngjitur në krye, ndërsa në ekrane të ngushta (`<= 860px`) degradon në një listë të zakonshme me gjerësi faqes; mbështet renderim CSR dhe hidratim statik SSG.

## Pikat kyçe të integrimit

Linja kohore përdor një listë grupimesh si burim të dhënash. Pas kalimit të `onPick(href, name)`, aplikacioni përpunon kalimin. `init(title, group_li)` përditëson sinkronisht titullin, grupimet sipas vitit dhe numrin e përgjithshëm. `setActive(indexOrHref)` përditëson veçmas elementin aktual. Faqet statike duhet thjesht të thërrasin `timelineHydrate(root)` për të marrë nën kontroll filtrimin me etiketa.

## Shembull përdorimi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lëshimi i motorit', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratim progresiv i DOM-it statik (montimi i filtrit me rënie të etiketave)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametra dhe eksportimet

- `Timeline(dom, onPick = null, extraRender = null)` kthen `[init, setActive, unmount]`.
- `init(title, group_li)` përditëson titullin, grupimet dhe numrin. Çdo grupim është `[vit, listë artikujsh]`, ndërsa çdo artikull është `[titull, datë, lidhje, a është i përzgjedhur, datë ISO]`. Lidhja është në mënyrë parazgjedhur varg i zbrazët, përzgjedhja është false, ndërsa kur data ISO mungon përdoret teksti i datës së shfaqur.
- `setActive(indexOrHref)` përditëson elementin aktual sipas indeksit që fillon nga zero ose sipas adresës së lidhjes. Kur kalohet `onPick(href, name)`, klikimi mbi kartë ndalon kalimin origjinal dhe thërret funksionin; pas kthimit të thirrjes, aplikacioni vendos nëse do të navigojë.
- `extraRender(act)` merr nyjën e zonës së veprimeve gjatë montimit fillestar; mund të shtojë butona ose komponentë dhe të kthejë një funksion pastrimi.
- Eksporti i emërtuar `timelineHydrate(root)`: hidraton menuën rënëse `.TagFilter` të nxjerrë drejtpërdrejt nga SSR në `ui/TagFilter`, fsheh kartat që nuk përputhen dhe vitet e zbrazëta sipas `data-tag` të kartës, dhe kthen një funksion çmontimi.
