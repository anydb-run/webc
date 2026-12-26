# Gada grupēšanas datu karšu laika līnijas navigācija

Gada grupējuma datumu karšu saraksts, paredzēts emuāra rakstu sarakstiem un versiju žurnāliem; darbvirsmas versijā — piespraužams sānu panelis, šaurākos ekrānos (`<= 860px`) reducēts par parastu sarakstu ar lapas platumu, ar atbalstu CSR renderēšanai un SSG statiskai hidratācijai.

## Iekļaušanas pamatprincipi

Laika skala izmanto grupētu sarakstu kā datu avotu. Pēc `onPick(href, name)` nodošanas pāreju apstrādā lietotne. `init(title, group_li)` sinhroni atjaunina virsrakstu, gadu grupas un kopējo skaitu. `setActive(indexOrHref)` atsevišķi atjaunina pašreizējo vienumu. Statiskajā lapā pietiek izsaukt `timelineHydrate(root)`, lai pārņemtu birkas filtrēšanu.

## Lietošanas piemērs

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogs', [
  ['2026', [['Dzinēja laidiens', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Pakāpenīga statiskā DOM hidratācija (piestiprinot atzīmju izvēlni)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri un eksportēšana

- `Timeline(dom, onPick = null, extraRender = null)` atgriež `[init, setActive, unmount]`.
- `init(title, group_li)` atjaunina virsrakstu, grupas un skaitu. Katra grupa ir formātā `[gads, rakstu saraksts]`, bet katrs raksts — `[virsraksts, datums, saite, vai ir atlasīts, ISO datums]`. Saite pēc noklusējuma ir tukša virkne, atlase pēc noklusējuma — false, un, ja ISO datums ir izlaists, tiek izmantots redzamais datuma teksts.
- `setActive(indexOrHref)` atjaunina pašreizējo vienumu pēc indeksa (sākot ar nulli) vai saites adreses. Ja ir nodots `onPick(href, name)`, kartītes noklikšķināšana bloķē oriģinālo pāreju un izsauc atgriezenisko saiti; pēc tās atgriešanās lietotne lemj par navigāciju.
- `extraRender(act)` pirmajā pieslēgšanas reizē saņem darbības zonas mezglu; tajā var pievienot pogas vai komponentus un atgriezt tīrīšanas funkciju.
- Nosauktais eksports `timelineHydrate(root)`: hidrē SSR tieši renderēto `.TagFilter` izvēlni par `ui/TagFilter`, slēpj kartītes, kas neatbilst `data-tag`, un tukšus gadus, kā arī atgriež atinstalēšanas funkciju.
